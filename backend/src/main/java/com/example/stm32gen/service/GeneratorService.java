package com.example.stm32gen.service;

import com.example.stm32gen.dto.ProjectRequest;
import com.example.stm32gen.model.Stm32Project;
import org.springframework.stereotype.Service;

@Service
public class GeneratorService {

    public Stm32Project generate(ProjectRequest request) {
        Stm32Project project = new Stm32Project();
        project.setName(request.getName());
        project.setMcuFamily(request.getMcuFamily());
        project.setMcuPart(request.getMcuPart());
        project.setVid(request.getVid() != null ? request.getVid() : 0x0483);
        project.setPid(request.getPid() != null ? request.getPid() : 0x5740);

        project.setIocContent(generateIoc(project));
        project.setMainContent(generateMain(project));
        project.setCdcIfContent(generateCdcIf(project));

        return project;
    }

    private String generateIoc(Stm32Project project) {
        return String.format("""
            # MicroXplorer Configuration
            # %s
            # Generic STM32F4 USB CDC Config
            Mcu.Family=%s
            Mcu.Part=%s
            USB_OTG_FS.IPParameters=Virtual_Com_Port
            USB_OTG_FS.Virtual_Com_Port=Device_Only
            USB_DEVICE.IPParameters=Virtual_Com_Port
            USB_DEVICE.Virtual_Com_Port=CDC
            USB_DEVICE.VID=0x%04X
            USB_DEVICE.PID=0x%04X
            """, project.getName(), project.getMcuFamily(), project.getMcuPart(), project.getVid(), project.getPid());
    }

    private String generateMain(Stm32Project project) {
        return """
            /* USER CODE BEGIN Header */
            /**
              ******************************************************************************
              * @file           : main.c
              * @brief          : Main program body for USB CDC
              ******************************************************************************
              */
            /* USER CODE END Header */
            #include "main.h"
            #include "usb_device.h"
            #include "usbd_cdc_if.h"

            int main(void)
            {
              HAL_Init();
              SystemClock_Config();
              MX_GPIO_Init();
              MX_USB_DEVICE_Init();

              char *msg = "Hello from STM32F4 USB CDC!\\r\\n";
              
              while (1)
              {
                CDC_Transmit_FS((uint8_t*)msg, strlen(msg));
                HAL_Delay(1000);
              }
            }
            """;
    }

    private String generateCdcIf(Stm32Project project) {
        return """
            /**
              ******************************************************************************
              * @file           : usbd_cdc_if.c
              * @version        : v1.0_Cube
              * @brief          : Usb device for Virtual Com Port.
              ******************************************************************************
              */
            #include "usbd_cdc_if.h"

            static int8_t CDC_Init_FS(void)
            {
              /* USER CODE BEGIN 3 */
              return (USBD_OK);
              /* USER CODE END 3 */
            }

            static int8_t CDC_Receive_FS(uint8_t* Buf, uint32_t *Len)
            {
              /* USER CODE BEGIN 6 */
              USBD_CDC_SetRxBuffer(&hUsbDeviceFS, &Buf[0]);
              USBD_CDC_ReceivePacket(&hUsbDeviceFS);
              return (USBD_OK);
              /* USER CODE END 6 */
            }
            """;
    }
}

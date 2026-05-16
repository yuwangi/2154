package com.example.stm32gen.dto;

import lombok.Data;

@Data
public class ProjectRequest {
    private String name;
    private String mcuFamily;
    private String mcuPart;
    private Integer vid;
    private Integer pid;
}

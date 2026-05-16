package com.example.stm32gen;

import com.example.stm32gen.dto.ProjectRequest;
import com.example.stm32gen.model.Stm32Project;
import com.example.stm32gen.repository.ProjectRepository;
import com.example.stm32gen.service.GeneratorService;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final ProjectRepository projectRepository;
    private final GeneratorService generatorService;

    @Override
    public void run(String... args) {
        if (projectRepository.count() == 0) {
            ProjectRequest sample = new ProjectRequest();
            sample.setName("默认测试项目");
            sample.setMcuFamily("STM32F4");
            sample.setMcuPart("STM32F407VET6");
            sample.setVid(0x0483);
            sample.setPid(0x5740);

            Stm32Project project = generatorService.generate(sample);
            projectRepository.save(project);
        }
    }
}

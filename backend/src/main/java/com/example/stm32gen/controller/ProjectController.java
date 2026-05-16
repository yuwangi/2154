package com.example.stm32gen.controller;

import com.example.stm32gen.dto.ProjectRequest;
import com.example.stm32gen.model.Stm32Project;
import com.example.stm32gen.repository.ProjectRepository;
import com.example.stm32gen.service.GeneratorService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/projects")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ProjectController {

    private final GeneratorService generatorService;
    private final ProjectRepository projectRepository;

    @PostMapping
    public ResponseEntity<Stm32Project> createProject(@RequestBody ProjectRequest request) {
        log.info("Creating STM32 project: {}", request.getName());
        if (request.getName() == null || request.getName().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }
        Stm32Project project = generatorService.generate(request);
        return ResponseEntity.ok(projectRepository.save(project));
    }

    @GetMapping
    public ResponseEntity<List<Stm32Project>> getAllProjects() {
        return ResponseEntity.ok(projectRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Stm32Project> getProject(@PathVariable Long id) {
        return projectRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProject(@PathVariable Long id) {
        log.info("Deleting project with id: {}", id);
        if (!projectRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        projectRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}

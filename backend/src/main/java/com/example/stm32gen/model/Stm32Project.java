package com.example.stm32gen.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "projects")
public class Stm32Project {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String mcuFamily; // e.g., STM32F4
    private String mcuPart;   // e.g., STM32F405RGTx
    private Integer vid;
    private Integer pid;

    @Column(columnDefinition = "TEXT")
    private String iocContent;

    @Column(columnDefinition = "TEXT")
    private String mainContent;

    @Column(columnDefinition = "TEXT")
    private String cdcIfContent;

    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}

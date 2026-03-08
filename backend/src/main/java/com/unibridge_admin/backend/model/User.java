package com.unibridge_admin.backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "user_details") // This MUST match your TiDB table name
@Data
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String email;
    private String role;
    private String department;
    private String year;

    @Column(name = "uploads_count")
    private Integer uploadsCount = 0;

    @Column(name = "downloads_count")
    private Integer downloadsCount = 0;

    @Column(name = "reports_received")
    private Integer reportsReceived = 0;
}
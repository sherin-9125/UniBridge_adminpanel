package com.unibridge_admin.backend.controller;

import com.unibridge_admin.backend.model.Report;
import com.unibridge_admin.backend.repository.ReportRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "http://localhost:3000")
public class ReportController { // <--- THIS MUST BE ReportController

    @Autowired
    private ReportRepository reportRepository;

    @GetMapping
    public List<Report> getAll() {
        return reportRepository.findAll();
    }

    @DeleteMapping("/{id}")
    public void deleteReport(@PathVariable Long id) {
        reportRepository.deleteById(id);
    }
}
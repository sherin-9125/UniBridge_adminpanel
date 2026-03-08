package com.unibridge_admin.backend.repository;

import com.unibridge_admin.backend.model.Resource;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface ResourceRepository extends JpaRepository<Resource, Long> {
    @Query(value = "SELECT * FROM resources", nativeQuery = true)
    List<Resource> findAllNative();
}
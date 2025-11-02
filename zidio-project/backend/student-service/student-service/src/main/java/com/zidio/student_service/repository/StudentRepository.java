package com.zidio.student_service.repository;


import com.zidio.student_service.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.List;
@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

}

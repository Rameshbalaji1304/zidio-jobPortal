package com.zidio.student_service.service;


import com.zidio.student_service.dto.StudentRequest;
import com.zidio.student_service.dto.StudentResponse;
import com.zidio.student_service.entity.Student;
import com.zidio.student_service.repository.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class StudentServiceImpl implements StudentService {

    private final StudentRepository repo;

    private StudentResponse map(Student s) {
        return StudentResponse.builder()
                .id(s.getId())
                .name(s.getName())
                .email(s.getEmail())
                .phone(s.getPhone())
                .education(s.getEducation())
                .skills(s.getSkills())
                .resumeUrl(s.getResumeUrl())
                .build();
    }

    @Override
    public StudentResponse create(StudentRequest req) {
        Student s = Student.builder()
                .name(req.getName())
                .email(req.getEmail())
                .phone(req.getPhone())
                .education(req.getEducation())
                .skills(req.getSkills())
                .resumeUrl(req.getResumeUrl())
                .build();
        return map(repo.save(s));
    }

    @Override
    public StudentResponse update(Long id, StudentRequest req) {
        Student s = repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found"));
        s.setName(req.getName());
        s.setEmail(req.getEmail());
        s.setPhone(req.getPhone());
        s.setEducation(req.getEducation());
        s.setSkills(req.getSkills());
        s.setResumeUrl(req.getResumeUrl());
        return map(repo.save(s));
    }

    @Override
    public void delete(Long id) {
        repo.deleteById(id);
    }

    @Override
    public StudentResponse getById(Long id) {
        return repo.findById(id).map(this::map)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found"));
    }

    @Override
    public List<StudentResponse> getAll() {
        return repo.findAll().stream().map(this::map).collect(Collectors.toList());
    }
}

package com.iqtechnologies.taskmanager.view;

import com.iqtechnologies.taskmanager.model.dto.TaskRequestDto;
import com.iqtechnologies.taskmanager.model.dto.TaskResponseDto;

import java.util.List;

public interface TaskService {
    List<TaskResponseDto> getAllTasks();
    TaskResponseDto getTaskById(Long id);
    TaskResponseDto createTask(TaskRequestDto taskRequestDto);
    TaskResponseDto updateTask(Long id, TaskRequestDto taskRequestDto);
    TaskResponseDto toggleTaskCompletion(Long id);
    void deleteTask(Long id);
}
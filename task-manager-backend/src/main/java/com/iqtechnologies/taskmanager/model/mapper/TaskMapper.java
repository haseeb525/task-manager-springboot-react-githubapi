package com.iqtechnologies.taskmanager.model.mapper;

import com.iqtechnologies.taskmanager.model.dto.TaskRequestDto;
import com.iqtechnologies.taskmanager.model.dto.TaskResponseDto;
import com.iqtechnologies.taskmanager.model.entity.Task;

public class TaskMapper {

    public static Task toEntity(TaskRequestDto dto) {
        if (dto == null) return null;

        return Task.builder()
                .title(dto.getTitle())
                .description(dto.getDescription())
                .completed(dto.isCompleted())
                .build();
    }

    public static TaskResponseDto toDto(Task entity) {
        if (entity == null) return null;

        return TaskResponseDto.builder()
                .id(entity.getId())
                .title(entity.getTitle())
                .description(entity.getDescription())
                .completed(entity.isCompleted())
                .createdAt(entity.getCreatedAt())
                .updatedAt(entity.getUpdatedAt())
                .build();
    }
}
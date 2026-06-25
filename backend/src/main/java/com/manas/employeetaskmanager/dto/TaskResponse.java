package com.manas.employeetaskmanager.dto;

import com.manas.employeetaskmanager.entity.Task;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Setter
@Getter
@NoArgsConstructor
@AllArgsConstructor
public class TaskResponse {

    private Long id;
    private String title;
    private String description;

    private Long employeeId;
    private String employeeName;

}
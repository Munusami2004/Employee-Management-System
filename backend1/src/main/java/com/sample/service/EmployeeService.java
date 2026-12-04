package com.sample.service;

import java.util.List;

import com.sample.entity.EmployeeEntity;

public interface EmployeeService {
	
	List<EmployeeEntity> getEmployeeAllDetails();
	
	EmployeeEntity getEmployeeDetailsById(int id);
	
	boolean  deleteEmployeeDetailsById(int id);
	
	EmployeeEntity postEmployeeDetails(EmployeeEntity entity);
	
	EmployeeEntity updateEmployeeAllDetails(int id,EmployeeEntity entity);
	
	EmployeeEntity updateEmployeeDetailsById(int id,EmployeeEntity entity);
	
	List<EmployeeEntity> searchEmployeeByName(String name);
	
	

}

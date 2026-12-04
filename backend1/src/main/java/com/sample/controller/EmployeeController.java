package com.sample.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.sample.entity.EmployeeEntity;
import com.sample.implementation.ServiceImple;

@RestController
@RequestMapping("/employee")
@CrossOrigin(origins = "http://localhost:3000")
public class EmployeeController {
	@Autowired
	 ServiceImple imple;
	
	@GetMapping
	public List<EmployeeEntity> getEmployeeAllDetailsInfo(){
		List<EmployeeEntity> employeeAllDetails = imple.getEmployeeAllDetails();
		return employeeAllDetails;
		
	}
	@GetMapping(value="/{emp_id}")
	public EmployeeEntity getEmpByIdInfo(@PathVariable int emp_id) {
		EmployeeEntity employeeDetailsById = imple.getEmployeeDetailsById(emp_id);
		return employeeDetailsById;
	}
	@DeleteMapping(value="/{emp_id}")
	public boolean deleteEmployeeDetailsInfo(@PathVariable int emp_id) {
		boolean deleteEmployeeDetailsById = imple.deleteEmployeeDetailsById(emp_id);
		return deleteEmployeeDetailsById;
	}
	@PostMapping
	public EmployeeEntity postEmployeeDetailsInfo(
	        @RequestBody EmployeeEntity entity) {

		EmployeeEntity postEmployeeDetails =
	            imple.postEmployeeDetails(entity);

	    return postEmployeeDetails;
	}
	@PutMapping(value = "/{id}")
	public EmployeeEntity updateEmployeeDetailsByIdInfo(
	        @PathVariable int id,
	        @RequestBody EmployeeEntity entity) {

	    EmployeeEntity updateEmployee =
	            imple.updateEmployeeAllDetails(id, entity);

	    return updateEmployee;
	}
	@PatchMapping(value = "/{id}")
	public EmployeeEntity updateEmployeeNameByIdInfo(
	        @PathVariable int id,
	        @RequestBody EmployeeEntity entity) {

		EmployeeEntity updateEmployeeNameById =
	            imple.updateEmployeeDetailsById(id, entity);

	    return updateEmployeeNameById;
	}
	@GetMapping("/search")
	public List<EmployeeEntity> searchStudent(
	        @RequestParam String name) {

	    List<EmployeeEntity> emp =
	            imple.searchEmployeeByName(name);

	    return emp;
	}

}

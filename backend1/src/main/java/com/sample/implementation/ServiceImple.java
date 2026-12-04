package com.sample.implementation;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import com.sample.entity.EmployeeEntity;
import com.sample.repository.EmployeeRepo;
import com.sample.service.EmployeeService;
@Component
public class ServiceImple implements EmployeeService {
	@Autowired
	EmployeeRepo repo;

	@Override
	
	public List<EmployeeEntity> getEmployeeAllDetails() {
		List<EmployeeEntity> all = repo.findAll();
		
		return all;
	}

	@Override

	public EmployeeEntity getEmployeeDetailsById(int id) {
		Optional<EmployeeEntity> byId = repo.findById(id);
		if(byId.isPresent()) {
			EmployeeEntity employeeEntity = byId.get();
			return employeeEntity;
		}
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public boolean deleteEmployeeDetailsById(int id) {
		if(repo.existsById(id)) {
			repo.deleteById(id);
			return true;
		}
		// TODO Auto-generated method stub
		return false;
	}

	@Override
	public EmployeeEntity postEmployeeDetails(EmployeeEntity entity) {
		EmployeeEntity save = repo.save(entity);
		// TODO Auto-generated method stub
		return save;
	}

	@Override
	public EmployeeEntity updateEmployeeAllDetails(int id, EmployeeEntity entity) {
		Optional<EmployeeEntity> data = repo.findById(id);
		if(data.isPresent()) {
			EmployeeEntity existing = data.get();
			existing.setEmpName(entity.getEmpName());
			existing.setEmpAge(entity.getEmpAge());
			existing.setEmpEmail(entity.getEmpEmail());
			existing.setEmpPhone(entity.getEmpPhone());
			existing.setEmpDept(entity.getEmpDept());
			
			EmployeeEntity save = repo.save(existing);
			return save;
		}
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public EmployeeEntity updateEmployeeDetailsById(int id, EmployeeEntity entity) {
		Optional<EmployeeEntity> data1 = repo.findById(id);
		if(data1.isPresent()) {
			EmployeeEntity exist1 = data1.get();
			exist1.setEmpName(entity.getEmpName());
			EmployeeEntity save = repo.save(exist1);
			return save;
		}
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public List<EmployeeEntity> searchEmployeeByName(String name) {
		List<EmployeeEntity> byNameContainingIgnoreCase = repo.findByempNameContainingIgnoreCase(name);
		return byNameContainingIgnoreCase;
		// TODO Auto-generated method stub

	}

	

}

import { Injectable } from '@angular/core';
import { Project } from '../_models/Project';
import { Tag } from '../_models/Tag';

@Injectable({
  providedIn: 'root'
})
export class ProjectsService {

  projects: Project[] = [
      {id: 0, name: 'Authentication Page', summary: 'A registration page is connected with the database of MySQL and the data is stored in a form of table.', description: 'Using Django, Python, MYSQL, HTML, BOOTSTRAP', projectlink: 'https://github.com/RitabrataSG/Ecommerce_springboot', tags: [Tag.DJANGO, Tag.PYTHON,Tag.MYSQL], pictures: ["../../assets/demo1.png","../../assets/demo2.png","../../assets/demo3.png"]},
      {id: 1, name: 'Face Detection using Machine Learning', summary: 'A face detection classification is made in which you can identify the faces of a give persons.', description: 'Using Python, MACHINE LEARNING', projectlink: 'https://github.com/RitabrataSG/Face-Detection-Accuracy', tags: [Tag.PYTHON,Tag.MACHINELEARNING], pictures: ["../../assets/demo1.png","../../assets/demo2.png","../../assets/demo3.png"]},
      {id: 2, name: 'Breast Cancer Detection Machine Learning and Deep Learning', summary: 'Cancer detection model is made where you can detects the different kinds of cancer cell in human bodys.', description: 'Using Python, MACHINE LEARNING, DEEP LEARNING', projectlink: 'https://github.com/RitabrataSG/Breast-Cancer-Detection', tags: [Tag.MACHINELEARNING, Tag.PYTHON,Tag.DEEPLEARNING], pictures: ["../../assets/demo1.png","../../assets/demo2.png","../../assets/demo3.png"]},
      {id: 3, name: 'E-Commerce site', summary: 'Fully functional E-Commerce Site using HTML, CSS, and JavaScript for frontend and AngularJs and NodeJs used in the backend.', description: 'Using ANGULAR, BOOTSTRAP', projectlink: 'https://github.com/RitabrataSG/E-Commerce_Site', tags: [Tag.ANGULAR, Tag.BOOTSTRAP], pictures: []},
      {id: 4, name: 'Portfolio Page', summary: 'Fully functional portfolio page is made using HTML BOOTSTRAP and ANGULAR.', description: 'Using ANGULAR, HTML, BOOTSTRAP', projectlink: 'https://github.com/RitabrataSG/Portfolio-Page', tags: [Tag.ANGULAR, Tag.HTML,Tag.BOOTSTRAP], pictures: ["../../assets/demo1.png","../../assets/demo2.png","../../assets/demo3.png"]},
      {id: 5, name: 'Food Delivery System', summary: 'Fully functional Food Delivery page is made using JAVA SPRINGBOOT  BOOTSTRAP.', description: 'Using JAVA, SPRINGBOOT, BOOTSTRAP, MYSQL', projectlink: 'https://github.com/RitabrataSG/Ecommerce_springboot', tags: [Tag.JAVA, Tag.MYSQL,Tag.BOOTSTRAP], pictures: ["../../assets/demo1.png","../../assets/demo2.png","../../assets/demo3.png"]},
  ];

  constructor() { }

  GetProjects() {
    return this.projects;
  }
  GetProjectById(id: number) : Project {
    let project= this.projects.find(project => project.id === id);

    if (project === undefined){
      throw new TypeError('There are no project are their with thiis id:' +id);
    }
    return project;
  }
  
  GetProjectByFilter(filterTags: Tag[]){
    let filteredProjects: Project[]= [];

    this.projects.forEach(function (project){
      let foundAll = true;

      filterTags.forEach(function (filterTag){
        if (project.tags.includes(filterTag) ==false){
          foundAll = false;

        }
      });

      if(foundAll){
        filteredProjects.push(project);
      }
    });

    return filteredProjects;
  }
}

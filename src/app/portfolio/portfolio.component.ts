import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Project } from '../_models/Project';
import { Tag } from '../_models/Tag';
import { ProjectsService } from '../_services/projects.service';
import { filter } from 'rxjs';

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.css'],
})
export class PortfolioComponent implements OnInit{

  projects = {} as Project[];

  isCollapsed: boolean = true;

  python: boolean = false;
  angular: boolean = false;
  django: boolean = false;
  mysql: boolean = false;
  machinelearning: boolean = false;
  deeplearning: boolean = false;
  bootstrap: boolean = false;
  htmlcss: boolean = false;
  java: boolean = false;
  javascript: boolean = false;

  constructor(private titleService: Title, private projectService: ProjectsService){
      this.titleService.setTitle('Ritabrata SG - Portfolio');
  }
  ngOnInit(): void {
    this.projects = this.projectService.GetProjects();
  }

  Filter(){
    let filterTags: Tag[] = [];

    if (this.python){
      filterTags.push(Tag.PYTHON);
    }
    if (this.angular){
      filterTags.push(Tag.ANGULAR);
    }
    if (this.django){
      filterTags.push(Tag.DJANGO);
    }
    if (this.mysql){
      filterTags.push(Tag.MYSQL);
    }
    if (this.machinelearning){
      filterTags.push(Tag.MACHINELEARNING);
    }
    if (this.deeplearning){
      filterTags.push(Tag.DEEPLEARNING);
    }
    if (this.bootstrap){
      filterTags.push(Tag.BOOTSTRAP);
    }
    if (this.htmlcss){
      filterTags.push(Tag.HTML);
    }
    if (this.java){
      filterTags.push(Tag.JAVA);
    }
    if (this.javascript){
      filterTags.push(Tag.JAVASCRIPT);
    }
    this.projects = this.projectService.GetProjectByFilter(filterTags); 
  }
}





import { Component } from '@angular/core';
import { Header } from '../header/header';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-home',
  imports: [Header],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  constructor(private http : HttpClient){}

  ngOnInit() : void{
    this.getTrendingMovies();
  }

  getTrendingMovies(){
    this.http.get('http://localhost:4200/assets/data/trending-movies.json')
  }
}

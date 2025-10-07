import { Component ,OnInit} from '@angular/core';
import { Header } from '../header/header';
import { HttpClient} from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { NgbRatingModule } from '@ng-bootstrap/ng-bootstrap';
import { FeatureModule } from '../feature/feature-module';
import { StarRating } from '../feature/star-rating/star-rating';

@Component({
  selector: 'app-home',
  imports: [Header,CommonModule,NgbRatingModule,FeatureModule],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit {
  trendingMovies : any;
  constructor(private http : HttpClient){}

  ngOnInit() : void{
    this.getTrendingMovies();
  }

  getTrendingMovies(){
    this.http.get('http://localhost:4200/assets/data/trending-movies.json').subscribe((movies)=>{
      this.trendingMovies = movies;
      console.log(this.trendingMovies);
    });
  }
}

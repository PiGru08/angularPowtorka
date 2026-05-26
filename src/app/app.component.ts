import { Component, NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'egzamin';
  imie = "";
  nazwisko = "";
  liczbaBiletowNormalnych = 0;
  liczbaBiletowUlgowych = 0;
  listaUlg = ["","uczeń","student","emeryt"]
  wybranaUlga = "";
  czyKarta = false;
  wynik = "";
  cena = 0;
  wynik2 = "";
  blokada = false;

  formularz(){
    this.cena = 0;
    console.log(this.imie + ", "+ this.liczbaBiletowNormalnych+", "+this.liczbaBiletowUlgowych+", "+this.wybranaUlga)
    this.cena += this.liczbaBiletowNormalnych * 20;
    this.cena += this.liczbaBiletowUlgowych * 10;

    if(this.czyKarta == true){
      this.cena = this.cena * 0.9;
      this.wynik = "Masz 10% zniżki, kartę pokaż przy wejściu do galerii"
    }

    if(this.wybranaUlga == "uczeń"){
      this.wynik2 = "Łączna cena biletów wynosi "+this.cena+". Obowiązkowa legitymacja szkolna lub studencka."
    }else if(this.wybranaUlga == "student"){
      this.wynik2 = "Łączna cena biletów wynosi "+this.cena+". Obowiązkowa legitymacja szkolna lub studencka."
    }else if(this.wybranaUlga == "emeryt"){
      this.wynik2 = "Łączna cena biletów wynosi "+this.cena+". Obowiązkowa legitymacja emeryta."
    }else{
      this.wynik2 = "Łączna cena biletów wynosi "+this.cena
    }
    this.blokada = true;
  }
}

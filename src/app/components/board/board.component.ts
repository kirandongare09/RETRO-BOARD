import { Component } from '@angular/core';

@Component({
  selector: 'app-board',
  standalone: false,
  templateUrl: './board.component.html',
  styleUrls: ['./board.component.css'],
})
export class BoardComponent {
  sections = [
    { title: 'What went well', cards: [] as string[] },
    { title: 'What can be improved', cards: [] as string[] },
    { title: 'Start doing', cards: [] as string[] },
    { title: 'Action items', cards: [] as string[] },
  ];

  addCard(sectionIndex: number) {
    this.sections[sectionIndex].cards.push('');
  }

  saveCard(sectionIndex: number, cardIndex: number, event: Event) {
    const input = event.target as HTMLTextAreaElement;
    this.sections[sectionIndex].cards[cardIndex] = input.value;
  }
}

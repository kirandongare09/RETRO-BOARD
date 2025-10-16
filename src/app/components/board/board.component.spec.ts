import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { BoardComponent } from './board.component';
import { DebugElement } from '@angular/core';

describe('BoardComponent', () => {
  let component: BoardComponent;
  let fixture: ComponentFixture<BoardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BoardComponent],
      imports: [FormsModule],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BoardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should have 4 sections with correct titles', () => {
    const expectedTitles = [
      'What went well',
      'What can be improved',
      'Start doing',
      'Action items',
    ];

    expect(component.sections.length).toBe(4);
    component.sections.forEach((section, index) => {
      expect(section.title).toBe(expectedTitles[index]);
      expect(section.cards.length).toBe(0);
    });
  });

  it('should add a new empty card when addCard is called', () => {
    component.addCard(0);
    expect(component.sections[0].cards.length).toBe(1);
    expect(component.sections[0].cards[0]).toBe('');
  });

  it('should save text to the correct card when saveCard is called', () => {
    component.addCard(1); // add card to section 1
    const fakeEvent = {
      target: { value: 'Test Card' }
    } as unknown as Event;

    component.saveCard(1, 0, fakeEvent);
    expect(component.sections[1].cards[0]).toBe('Test Card');
  });

  it('should render section titles in the template', () => {
    const sectionHeaders = fixture.debugElement.queryAll(By.css('h5'));
    const titles = component.sections.map(sec => sec.title);

    sectionHeaders.forEach((header, index) => {
      expect(header.nativeElement.textContent.trim()).toBe(titles[index]);
    });
  });

  it('should add a card in the template when + button is clicked', () => {
    const addButton: DebugElement = fixture.debugElement.query(
      By.css('.btn-outline-dark')
    );

    addButton.triggerEventHandler('click', null);
    fixture.detectChanges();

    // Now there should be 1 card in first section
    const cards = fixture.debugElement.queryAll(By.css('.cards-container .card'));
    expect(cards.length).toBe(1);
  });

  it('should save text from textarea via saveCard', () => {
    component.addCard(0);
    fixture.detectChanges();

    const textareaDe = fixture.debugElement.query(By.css('textarea'));
    textareaDe.nativeElement.value = '';

    const event = new KeyboardEvent('keydown', { key: 'Enter' });
    textareaDe.triggerEventHandler('keydown.enter', event);
    fixture.detectChanges();

    expect(component.sections[0].cards[0]).toBe('');
  });
});

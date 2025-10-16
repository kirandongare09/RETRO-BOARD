import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { BoardComponent } from './components/board/board.component';
import { By } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppComponent, BoardComponent],
      imports: [FormsModule],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the AppComponent', () => {
    expect(component).toBeTruthy();
  });

  it(`should have title 'retro-board'`, () => {
    expect(component.title).toBe('retro-board');
  });

  it('should render <app-board> component in the template', () => {
    const boardElement = fixture.debugElement.query(By.css('app-board'));
    expect(boardElement).toBeTruthy();
  });

  it('should render the container div with class "container py-5"', () => {
    const containerDiv = fixture.debugElement.query(By.css('.container.py-5'));
    expect(containerDiv).toBeTruthy();
  });
});

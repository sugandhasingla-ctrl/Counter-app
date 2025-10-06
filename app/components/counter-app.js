import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';
import { inject as service } from '@ember/service';

export default class CounterAppComponent extends Component {
  @service router;

  @tracked counter = 0;
  @tracked isLoading = false;

  constructor() {
    super(...arguments);
    this.setupKeyboardListeners();
  }

  willDestroy() {
    super.willDestroy();
    this.removeKeyboardListeners();
  }

  // Computed property for counter styling
  get counterClass() {
    if (this.counter > 0) return 'positive';
    if (this.counter < 0) return 'negative';
    return 'neutral';
  }

  // Actions
  @action
  increment() {
    this.animateAction(() => {
      this.counter++;
    });
  }

  @action
  decrement() {
    this.animateAction(() => {
      this.counter--;
    });
  }

  @action
  reset() {
    this.animateAction(() => {
      this.counter = 0;
    });
  }

  // Helper methods
  animateAction(callback) {
    this.isLoading = true;

    // Small delay for visual feedback
    setTimeout(() => {
      callback();
      this.isLoading = false;
    }, 100);
  }

  setupKeyboardListeners() {
    this.keydownHandler = (event) => {
      switch(event.key) {
        case 'ArrowUp':
        case '+':
          event.preventDefault();
          this.increment();
          break;
        case 'ArrowDown':
        case '-':
          event.preventDefault();
          this.decrement();
          break;
        case 'r':
        case 'R':
          event.preventDefault();
          this.reset();
          break;
      }
    };

    document.addEventListener('keydown', this.keydownHandler);
  }

  removeKeyboardListeners() {
    if (this.keydownHandler) {
      document.removeEventListener('keydown', this.keydownHandler);
    }
  }
}

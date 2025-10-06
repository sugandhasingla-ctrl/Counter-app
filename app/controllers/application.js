import Controller from '@ember/controller';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';

export default class ApplicationController extends Controller {
  @tracked counter = 0;

  @action
  increment() {
    this.counter++;
  }

  @action
  decrement() {
    this.counter--;
  }

  @action
  reset() {
    this.counter = 0;
  }
}

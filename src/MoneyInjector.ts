import { jsCode } from './MoneyInjector';

/**
 * JavaScript that runs inside the WebView.
 * It finds the global object that holds the money value
 * and exposes two functions: increaseMoney & decreaseMoney.
 *
 * The game renders the balance in an element with id="money-display".
 * If the DOM changes, adjust the selector below.
 */
export default jsCode;

import React from 'react';
import { AppRegistry } from 'react-native';
import App from './App';
import './styles/theme.css';

AppRegistry.registerComponent('PortfolioApp', () => App);

AppRegistry.runApplication('PortfolioApp', {
  rootTag: document.getElementById('root'),
});

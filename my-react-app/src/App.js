import React, { useState } from 'react';
import './App.css';
import Navbar from './Components/Navbar';
import Textform from './Components/Textform';
import Alert from './Components/Alert';

function App() {
  const themes = {
    light: {
      name: 'light',
      backgroundColor: 'white',
      navbarClass: 'navbar-light bg-light',
      textColor: '#042743',
      buttonColor: 'primary'
    },
    dark: {
      name: 'dark',
      backgroundColor: '#042743',
      navbarClass: 'navbar-dark bg-dark',
      textColor: 'white',
      buttonColor: 'secondary'
    },
    blue: {
      name: 'blue',
      backgroundColor: '#e3f2fd',
      navbarClass: 'navbar-dark bg-primary',
      textColor: '#0d47a1',
      buttonColor: 'info'
    },
    green: {
      name: 'green',
      backgroundColor: '#e8f5e8',
      navbarClass: 'navbar-dark bg-success',
      textColor: '#1b5e20',
      buttonColor: 'success'
    },
    red: {
      name: 'red',
      backgroundColor: '#ffebee',
      navbarClass: 'navbar-dark bg-danger',
      textColor: '#b71c1c',
      buttonColor: 'danger'
    },
    purple: {
      name: 'purple',
      backgroundColor: '#f3e5f5',
      navbarClass: 'navbar-dark bg-secondary',
      textColor: '#4a148c',
      buttonColor: 'secondary'
    },
    orange: {
      name: 'orange',
      backgroundColor: '#fff3e0',
      navbarClass: 'navbar-dark bg-warning',
      textColor: '#e65100',
      buttonColor: 'warning'
    },
    pink: {
      name: 'pink',
      backgroundColor: '#fce4ec',
      navbarClass: 'navbar-dark bg-light',
      textColor: '#880e4f',
      buttonColor: 'primary'
    }
  };

  const [currentTheme, setCurrentTheme] = useState(themes.light);
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    });
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  };

  const toggleTheme = () => {
    const themeKeys = Object.keys(themes);
    const currentIndex = themeKeys.indexOf(currentTheme.name);
    const nextIndex = (currentIndex + 1) % themeKeys.length;
    const nextTheme = themes[themeKeys[nextIndex]];
    setCurrentTheme(nextTheme);
    document.body.style.backgroundColor = nextTheme.backgroundColor;
    showAlert(`${nextTheme.name.charAt(0).toUpperCase() + nextTheme.name.slice(1)} theme has been enabled`, "success");
  };

  return (
    <>
      <Navbar title="TextUtils" theme={currentTheme} toggleTheme={toggleTheme} />
      <Alert alert={alert} />
      <div className="container my-3">
        <Textform showAlert={showAlert} heading="Enter the text to analyze below" theme={currentTheme} />
      </div>
    </>
  );
}

export default App;

import './App.css';
import VimeoPlayer from './vimeo';
import DropDown from './dropDown';

const App = () => {
  return (
    <div style={{ overflowX: 'hidden', width: '100%', position: 'relative'}}>
        <div className="container">
          <DropDown/>
          <div className="box" style={{marginLeft: '40px'}}>
            <h1 style={{fontSize: 24}}>Playlist for my hg</h1>
            <h2 style={{fontSize: 16}}>23/06/2025</h2>
          </div>
          <VimeoPlayer/>
          <div className="box" style={{marginLeft: '30px', marginTop: '-60px'}}>
            <h2 style={{fontSize: 24}}>Name of the songs:</h2>
            <div className='row'>
              <p style={{fontWeight: 800}}>Ascention</p> <p>‎‎ -‎ ‎ </p> <p>Adturnup</p> <p style={{fontWeight: 800, marginLeft: 15, color: '#9AA6FF'}}>5:31</p>
            </div>
            <div className='row'>
              <p style={{fontWeight: 800}}>Dream Girl</p> <p>‎‎ -‎ ‎ </p> <p>Crisaunt</p> <p style={{fontWeight: 800, marginLeft: 15, color: '#9AA6FF'}}>2:59</p>
            </div>
            <div className='row'>
              <p style={{fontWeight: 800}}>For the First Time</p> <p>‎‎ -‎  ‎ ‎ </p> <p>MacDeMarco</p> <p style={{fontWeight: 800, marginLeft: 15, color: '#9AA6FF'}}>3:02</p>
            </div>
            <div className='row'>
              <p style={{fontWeight: 800}}>Moonlight on the River</p> <p>-‎  ‎ ‎ </p> <p>MacDeMarco</p> <p style={{fontWeight: 800, marginLeft: 15, color: '#9AA6FF'}}>7:02</p>
            </div>
            <div className='row'>
              <p style={{fontWeight: 800}}>Forever</p> <p>‎‎ -‎ ‎ </p> <p>Elgvilleda</p> <p style={{fontWeight: 800, marginLeft: 15, color: '#9AA6FF'}}>3:12</p>
            </div>
            <div className='row'>
              <p style={{fontWeight: 800}}>Melting</p> <p>‎‎ -‎ ‎ </p> <p>Kali Uchis</p> <p style={{fontWeight: 800, marginLeft: 15, color: '#9AA6FF'}}>3:29</p>
            </div>
             <div className='row'>
              <p style={{fontWeight: 800}}>Lover Is a Day</p> <p>‎‎ -‎ ‎ </p> <p>CUCO</p> <p style={{fontWeight: 800, marginLeft: 15, color: '#9AA6FF'}}>7:36</p>
            </div>
            <div className='row'>
              <p style={{fontWeight: 800}}>I Love You So</p> <p>‎‎ -‎ ‎ </p> <p>The Walters</p> <p style={{fontWeight: 800, marginLeft: 15, color: '#9AA6FF'}}>2:40</p>
            </div>
            <div className='row'>
              <p style={{fontWeight: 800}}>YKWIM</p> <p>‎‎ -‎ ‎ </p> <p>Yot club</p> <p style={{fontWeight: 800, marginLeft: 15, color: '#9AA6FF'}}>3:32</p>
            </div>
            <div className='row'>
              <p style={{fontWeight: 800}}>Telephone</p> <p>‎‎ -‎ ‎ </p> <p>Vacations</p> <p style={{fontWeight: 800, marginLeft: 15, color: '#9AA6FF'}}>3:30</p>
            </div>
            <div className='row'>
              <p style={{fontWeight: 800}}>In my head</p> <p>‎‎ -‎ ‎ </p> <p>Bedroom</p> <p style={{fontWeight: 800, marginLeft: 15, color: '#9AA6FF'}}>5:59</p>
            </div>
            <div className='row'>
              <p style={{fontWeight: 800}}>Without You</p> <p>‎‎ -‎ ‎ </p> <p>Strawberry guy</p> <p style={{fontWeight: 800, marginLeft: 15, color: '#9AA6FF'}}>3:48</p>
            </div>
            <div className='row'>
              <p style={{fontWeight: 800}}>No. 1 Party Anthem</p> <p>‎  ‎-‎  ‎ ‎ </p> <p>Arctic Monkeys</p> <p style={{fontWeight: 800, marginLeft: 15, color: '#9AA6FF'}}>4:03</p>
            </div>
            <div className='row'>
              <p style={{fontWeight: 800}}>Sunsetz</p> <p>‎‎ -‎ ‎ </p> <p>CAS</p> <p style={{fontWeight: 800, marginLeft: 15, color: '#9AA6FF'}}>3:35</p>
            </div>
            <div className='row'>
              <p style={{fontWeight: 800}}>sweater weather</p> <p>‎  ‎-‎  ‎ ‎ </p> <p>The Neighbourhood</p> <p style={{fontWeight: 800, marginLeft: 15, color: '#9AA6FF'}}>3:36</p>
            </div>
            <div className='row'>
              <p style={{fontWeight: 800}}>505</p> <p>‎‎ -‎ ‎ </p> <p>Arctic Monkeys</p> <p style={{fontWeight: 800, marginLeft: 15, color: '#9AA6FF'}}>4:13</p>
            </div>
          </div>
        </div>
    </div>
  );
}

export default App;

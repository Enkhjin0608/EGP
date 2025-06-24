import React, { useState } from 'react';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';

const DropDown = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => setIsOpen(prev => !prev);

  return (
    <div
      onClick={toggleDropdown}
      style={{
        marginTop: '30px',
        marginLeft: isOpen ? '40px' : '50px',
        padding: isOpen ? '16px' : '5px',
        backgroundColor: '#9287BB',
        borderStyle: 'solid',
        borderWidth: 5,
        borderColor: '#342A58',
        borderRadius: 30,
        color: '#342A58',
        width: '70vw'
      }}
    >
      <div style={{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
      }}>
        <MailOutlineIcon/>
        <h3>a message for you</h3>
        <NotificationsNoneIcon/>
      </div>

      {/* Expanded Content */}
      {isOpen && (
        <div style={{

        }}>
          <p>
            Life’s a mess sometimes, like stepping on a LEGO barefoot, but emotionally. It is tough
            and exhausting, no sugarcoating that. But here’s the deal: you’ve made it this far,
            still standing, still fighting, still trying to get your ass up through the chaos. That
            alone is proof you’re THE certified DIVA.
          </p>
          <p>
            Sure, life throws curveballs (and sometimes bricks), but every rough patch teaches you
            something, like who your real friends are or how many stress snacks you can eat before
            it’s “concerning”.
          </p>
          <p>
            Just remember that your people (and probably your pet, too) believe in you. They see a
            bright, happy future for you, and you should too.
          </p>
          <p>
            And hey, when the going gets rough and your brain decides to spiral at 3AM, I’m here.
            Not just to listen, but to roast your bitchass and laugh until we both forget what we
            were crying about.
          </p>
          <p>
            Let’s survive this circus together, one brainrot and meltdown at a time.
          </p>
          <p>Anyways, here's a couple of songs that i thought you might like, cause i likey🙂‍↕️🎧</p>
        </div>
      )}
    </div>
  );
};

export default DropDown;
const VimeoPlayer = () => {
  return (
    <div>
      <div style={{padding:'98.33% 0 0 0', position: "relative"}}>
        <iframe src="https://player.vimeo.com/video/1095921114?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" style={{position: 'absolute', top:0,left:0,width:'330px',height:'330px', marginLeft: '40px'}} title="E">
        </iframe>
        </div>
        <script src="https://player.vimeo.com/api/player.js"></script>
    </div>
  );
};

export default VimeoPlayer;
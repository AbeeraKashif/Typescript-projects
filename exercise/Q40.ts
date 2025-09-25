function makeAlbum(artist: string, title: string, tracks?: number) {
    let album: { artist: string; title: string; tracks?: number } = {
      artist: artist,
      title: title,
    };
  
    if (tracks !== undefined) {
      album.tracks = tracks;
    }
  
    return album;
  }
  
  console.log(makeAlbum("Ali", "First Song"));
  console.log(makeAlbum("Sara", "Love Tunes"));
  console.log(makeAlbum("Omar", "Best Hits", 12));
  console.log(makeAlbum("Ayesha", "Melody Queen", 8));
  
  
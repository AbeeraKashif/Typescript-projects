"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function makeAlbum(artist, title, tracks) {
    let album = {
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
//# sourceMappingURL=Q40.js.map
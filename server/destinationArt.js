// Asset references are the shipped public Outzide catalog. No artwork is generated.
const publicOrigin="https://www.zaylist.com";
const media=path=>typeof path==="string" && /^assets\/(?:photos|motifs)\/[\w./-]+$/.test(path) && !path.split("/").includes("..")
  ? publicOrigin+"/outzide-map/"+path:null;
const venueArt=new Map([
  ["Alberta Rose Theatre","Alberta-Rose-Theatre"],["Darcelle XV Showplace","Darcelle-XV"],
  ["Eagle Portland","Eagle-Portland"],["Holocene","Holocene"],["Pizza Thief","Pizza-Thief"],["Stag PDX","Stag-PDX"],
]);
export const venueHero=name=>venueArt.has(name)?publicOrigin+"/placez-six/"+venueArt.get(name)+"-hero-720.webp":null;
export function destinationArt(p) {
  const photo=p.photo;
  return {
    photo:media(photo?.variants?.find(v=>v.width===640)?.src || photo?.src),
    photoFull:media(photo?.src),
    overlay:media(photo?.overlayVariants?.find(v=>v.width===640)?.src || photo?.overlaySrc),
    glow:photo?.rank<=20 ? media(photo.overlayGlowSrc) : null,
    motif:media(p.art), photoAlt:photo?.alt || p.name,
    photoCredit:photo ? {author:photo.author,license:photo.license,sourceUrl:photo.sourceUrl}:null,
  };
}

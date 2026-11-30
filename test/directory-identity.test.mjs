import {test} from "node:test";
import assert from "node:assert/strict";
import {existsSync} from "node:fs";
import {publishedDirectoryIdentity} from "../server/directoryIdentity.js";
import {openSnapshot} from "../server/snapshot.js";

test("a reused production directory ID cannot transfer a venue's saved identity", () => {
  const saving = publishedDirectoryIdentity({id:99,name:"Birdhouse Tattoo · Noble"});
  const newVenue = publishedDirectoryIdentity({id:500000099,name:"Inbundance Wealth Management"});
  assert.equal(saving.id,99);
  assert.notEqual(saving.production_id,99);
  assert.equal(newVenue.production_id,99);
  assert.notEqual(newVenue.id,saving.id);
  assert.equal(publishedDirectoryIdentity({id:-1,name:"Inbundance Wealth Management"}),null);

  const {db,source} = openSnapshot(new URL("../server/",import.meta.url).pathname);
  try {
    if (source === "published-records") {
      for(const row of db.prepare("SELECT id,name FROM businesses WHERE active=1").all()){
        const identity=publishedDirectoryIdentity(row);
        assert.ok(identity);
        assert.equal(identity.id,row.id);
        if(identity.logoSvg)assert.ok(existsSync(new URL("../public"+identity.logoSvg,import.meta.url)));
      }
    }
  } finally {db.close();}
});

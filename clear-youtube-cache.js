// One-time cleanup: clear Maasea YouTube script persistent cache.
// Shadowrocket has no UI to delete $persistentStore keys, so this runs
// on the next youtubei log_event request and removes the stale entries
// that make homepage sponsored ads come back.
try { $persistentStore.write(null, "YouTubeAdvertiseInfo"); } catch (e) {}
try { $persistentStore.write(null, "YouTubeConfig"); } catch (e) {}
$done({});

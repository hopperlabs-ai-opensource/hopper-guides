# List every file it made

## What goes in the manifest?

Which renderer and version made the copy, the fingerprint of each input, and every file it made with its path, fingerprint and mode.

Hopper's product renderer writes all of this to `.hopper-generation.json`. It adds one more fingerprint, worked out from every file's path, fingerprint and mode, for the copy as a whole.

## Why fingerprint every file, not only the whole copy?

So a check can name the one file that changed.

The Workforce renderer's manifest records a fingerprint for every file the renderer owns. Any change to one of those files is drift, and fails closed.

## Which files does the factory own?

The ones its manifest lists. The rest belong to the copy.

The Workforce renderer reads a separate ownership file, `generation.ownership.json`, that says which paths are the role's own. Anything it does not name belongs to the role, and the renderer never writes that file.

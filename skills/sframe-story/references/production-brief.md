# Production brief for an SFrame story

Copy the [example brief](../assets/brief.example.json) into the film's working folder as `brief.json`. It records production decisions beside the Comp source and can be read by another agent during review. SFrame reads the Comp package and project manifest for playback.

| Section | Establish and update |
| --- | --- |
| `title`, `audience`, `language`, `canvas` | Identify the film, spoken language, composition size and review frame rate. Treat `target_duration_ticks` as the intended length. |
| `style` | Point to the selected style guide and record choices already approved for this film. The guide is reusable across films. |
| `assets` | List the reusable characters, props and sets by stable ID. Record the poses, contact points and silhouettes that matter across scenes. |
| `speakers` | Give each speaking role an ID. Set `voice_profile_id` to the actual SFrame profile chosen for that role. Keep it null while casting is pending. |
| `scenes` and `shots` | Give each scene and shot a stable ID, action and list of asset IDs. Record what changes on screen, how the shot is framed, and which character reactions, camera moves or effects mark the beat. Add start and end ticks and mark the frames needed to verify the action. |
| `voice_cues` | Record the script by cue and speaker ID. For dialogue, note the intended listener and planned response. After creating the audio, add the local path, measured duration and position. Record mouth and reaction timings in the corresponding shot when they affect what the audience sees. |

Use integer Comp source ticks at 120,000 ticks per second. Write null for timings still open during planning. After measuring audio, set adjoining shot boundaries using one clock. The end boundary of a shot is exclusive. Sample its last visible frame strictly before that boundary. When reviewing a placed, trimmed or retimed Comp, resolve Timeline ticks through SFrame and record which clock each capture used.

Example motion cues for a pass are the setup pose, foot contact and ball separation. Each review mark has an expected visible state, so a reviewer can identify which part to fix. Keep the [frame review record](frame-review.md) with the brief or the review images.

# Individual messages specification

- **Purpose / users:** Support authorized communication with advocates.
- **Route:** `/individual/messages`; protected individual route.
- **Block order:** Page heading and stage notice; conversation list; active thread header; message history; compose form or locked state.
- **Interactions:** Select a thread, send a non-empty message, and open the related request.
- **States:** Loading, empty inbox, locked until allowed workflow stage, send pending/error, and disconnected preview.
- **Responsive / accessibility:** Conversation list and thread stack on mobile; messages announce politely; send control has a label.
- **Components / data:** StatusBadge, Button, Input, message/conversation service; Realtime when configured.
- **Security:** Only conversation participants can read or send; do not enable messaging before required acceptance.

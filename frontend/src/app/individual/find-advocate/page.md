# Advocate discovery specification

- **Purpose / users:** Help individuals discover suitable advocates using public professional information.
- **Route:** `/individual/find-advocate`; protected individual route.
- **Block order:** Page heading; request-context summary when available; search/filters; advocate cards; profile dialog; compare summary.
- **Filters:** Practice area, language, and location/search where supported by available profile data.
- **Interactions:** View profile, compare selected advocates, and begin a request with the selected advocate.
- **States:** Loading, no verified advocates, no filter matches, and service error; never present sample advocates as truly verified.
- **Responsive / accessibility:** Cards reflow; compare controls are labelled; profile dialog supports keyboard focus and close.
- **Components / data:** Advocate card, Dialog, Button, Select, StatusBadge; advocate discovery service.
- **Security:** Public profiles expose only approved fields; verification state is server-controlled.

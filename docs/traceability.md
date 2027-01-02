# Rules and traceability

| # | Rule from the specification | Implemented in | Status |
|---|---|---|---|
| H1 | Loading indicator while designs load | HomeScreen, StateView | Built |
| H2 | Scrollable list: name, image, price | HomeScreen (FlatList), CakeCard | Built (placeholder image) |
| H3 | Recent-order card only if there is an order | HomeScreen, OrderCard | Built |
| H4 | "Start a custom order" in thumb reach, opens form | HomeScreen, App | Built |
| H5 | Tapping a cake opens its detail | CakeCard (highlight only) | Deferred |
| H6 | Recent-order card opens Order Status | HomeScreen, App | Built |
| H7 | Error message with Retry | HomeScreen, StateView | Built |
| C1 | Description, occasion, pickup date, photo button | CustomOrderScreen, FormField | Built |
| C2 | Request disabled until description and date filled | requestOrder, PrimaryButton | Built |
| C3 | Photo thumbnail with remove option | CustomOrderScreen | Built (placeholder) |
| C4 | Real photo attachment | none | Deferred |
| C5 | Brief confirmation, then Order Status | requestOrder | Built |
| C6 | Inline message beside an empty required field | FormField | Built |
| O1 | Loading indicator | OrderStatusScreen, StateView | Built |
| O2 | Empty message with button to start an order | OrderStatusScreen | Built |
| O3 | Name, pickup date, deposit, status badge | OrderCard, StatusBadge | Built |
| O4 | "Ready for pickup" banner when Ready | OrderStatusScreen | Built |
| O5 | Tapping the card opens order detail | OrderStatusScreen (highlight only) | Deferred |
| O6 | Error message with Retry | OrderStatusScreen | Built |
| N1 | Bottom bar on every screen | BottomNav, App | Built |

Testing aid: DemoBar forces screen states and shows the width. Not a product feature.

Interaction: success haptic (expo-haptics) and a fade-in "Request sent" (Animated) on Custom Order, so Maya knows her request went through.

Orientation: portrait only, following the assignment (the specification also lists landscape).

# Android defaults

Recommend these when agreeing on the design, unless the task points elsewhere. The user's choice wins.

- Kotlin and Jetpack Compose, one module, MVVM: ViewModel with StateFlow, repository layer. Pass dependencies by hand; no Hilt in a small app.
- Room for stored data. Retrofit or Ktor for network calls.
- Every screen has loading, empty and error states. State survives rotation.
- Unit tests for the ViewModel and repository.
- Split the checking. You build, run unit tests, install the app and read the logs. The user taps through the app on the emulator and tells you what is wrong, because that is much faster than you doing it. Say exactly what to try, in at most five steps.
- Keys: anything inside an app can be extracted. Prefer services without a key. If one is unavoidable, read it from `local.properties`, restrict it at the provider, and state the risk in the README. An AI model key belongs on a server, never in the app.

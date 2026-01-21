import { Category, Question, Difficulty } from './types';

export const INITIAL_QUESTIONS: Question[] = [
  // Fundamentals
  {
    id: "f1",
    category: Category.Fundamentals,
    difficulty: Difficulty.Easy,
    question: "What is the primary difference between a GameObject and a Component in Unity?",
    options: [
      "A GameObject is a visual asset, while a Component is a script.",
      "A GameObject is a container for Components, which define its behavior and properties.",
      "They are the same thing but used in different contexts.",
      "Components are only for 2D games, GameObjects for 3D."
    ],
    correctAnswerIndex: 1,
    explanation: "GameObjects are the fundamental objects in Unity that represent characters, props, and scenery. They act as containers for Components, which actually implement the functionality (like Transform, MeshRenderer, or custom Scripts).",
  },
  {
    id: "f2",
    category: Category.Fundamentals,
    difficulty: Difficulty.Easy,
    question: "Why are Prefabs useful in Unity development?",
    options: [
      "They make the game run faster automatically.",
      "They are used to store high-resolution textures only.",
      "They allow you to create, configure, and store a GameObject as a reusable asset.",
      "They are required for mobile builds to work."
    ],
    correctAnswerIndex: 2,
    explanation: "Prefabs act as templates. When you change a Prefab asset, all instances of that Prefab in your scenes update automatically, which is essential for scalability and maintenance.",
  },
  {
    id: "f3",
    category: Category.Fundamentals,
    difficulty: Difficulty.Easy,
    question: "What is the key difference between Destroy(gameObject) and SetActive(false)?",
    options: [
      "Destroy is for UI elements, SetActive is for 3D objects.",
      "Destroy removes the object from memory permanently; SetActive just hides it but keeps it in memory.",
      "SetActive completely deletes the object's data.",
      "There is no difference."
    ],
    correctAnswerIndex: 1,
    explanation: "Destroy() removes the object effectively triggering OnDestroy. SetActive(false) disables the object (stopping Update) but keeps it in memory, preserving its state for later reuse (e.g., Object Pooling).",
  },
  {
    id: "f4",
    category: Category.Fundamentals,
    difficulty: Difficulty.Easy,
    question: "How does transform.localPosition differ from transform.position?",
    options: [
      "localPosition is relative to the screen center.",
      "position is for 2D, localPosition is for 3D.",
      "position is world coordinates; localPosition is relative to the parent GameObject.",
      "They are aliases for the same value."
    ],
    correctAnswerIndex: 2,
    explanation: "transform.position returns the absolute coordinates in the world. transform.localPosition returns coordinates relative to the parent object's transform.",
  },
  // Lifecycle
  {
    id: "l1",
    category: Category.Lifecycle,
    difficulty: Difficulty.Medium,
    question: "In the Unity Lifecycle, which method is called exactly once and always before any Start methods?",
    options: ["Update()", "FixedUpdate()", "Awake()", "OnEnable()"],
    correctAnswerIndex: 2,
    explanation: "Awake is used to initialize variables or state before the game starts. It is called only once during the lifetime of the script instance.",
    codeSnippet: "void Awake() {\n    // Initialize references here\n}"
  },
  {
    id: "l2",
    category: Category.Lifecycle,
    difficulty: Difficulty.Medium,
    question: "When should you use FixedUpdate() instead of Update()?",
    options: [
      "For UI animations and user input.",
      "For physics-related calculations and Rigidbody updates.",
      "When you need logic to run as fast as possible.",
      "Only in the Unity Editor, not in builds."
    ],
    correctAnswerIndex: 1,
    explanation: "FixedUpdate is called at a fixed framerate, which is synchronized with the physics engine. Standard Update is dependent on frame rates, which can fluctuate.",
  },
  {
    id: "l3",
    category: Category.Lifecycle,
    difficulty: Difficulty.Easy,
    question: "Which lifecycle method is called every time a GameObject is toggled from inactive to active?",
    options: ["Start()", "Awake()", "OnEnable()", "Update()"],
    correctAnswerIndex: 2,
    explanation: "While Awake and Start are usually only called once, OnEnable is called every single time the object or component is enabled, making it ideal for event subscriptions.",
  },
  {
    id: "l4",
    category: Category.Lifecycle,
    difficulty: Difficulty.Medium,
    question: "What is the primary use case for LateUpdate()?",
    options: [
      "Physics calculations.",
      "Handling Input.",
      "Network synchronization.",
      "Camera following logic to prevent jitter."
    ],
    correctAnswerIndex: 3,
    explanation: "LateUpdate runs after all Update calls are finished. This ensures the player has finished moving before the camera positions itself, preventing visual jitter.",
  },
  // Physics
  {
    id: "p1",
    category: Category.Physics,
    difficulty: Difficulty.Easy,
    question: "What is the effect of checking 'Is Trigger' on a Collider component?",
    options: [
      "The object becomes invisible.",
      "The object will no longer collide physically with others but will still trigger overlap events.",
      "The object will move twice as fast.",
      "It enables gravity for that specific object."
    ],
    correctAnswerIndex: 1,
    explanation: "Triggers are used to detect when an object enters a certain area without causing a physical collision (like a bounce). Use OnTriggerEnter to respond to these events.",
  },
  {
    id: "p2",
    category: Category.Physics,
    difficulty: Difficulty.Easy,
    question: "Can a Rigidbody (3D) interact with a Rigidbody2D?",
    options: [
      "Yes, if they are on the same layer.",
      "Yes, but only in FixedUpdate.",
      "No, they use completely different physics engines (PhysX vs Box2D).",
      "Only if one is a Trigger."
    ],
    correctAnswerIndex: 2,
    explanation: "Unity's 3D physics (NVIDIA PhysX) and 2D physics (Box2D) are separate systems. Colliders and Rigidbodies must match the dimension (2D vs 3D) to interact.",
  },
  // Architecture
  {
    id: "a1",
    category: Category.Architecture,
    difficulty: Difficulty.Hard,
    question: "What is a common use case for a Singleton pattern in Unity?",
    options: [
      "To allow every script to be accessed from everywhere easily.",
      "To ensure only one instance of a manager (like GameManager or AudioManager) exists.",
      "To replace all Prefabs in a project.",
      "To handle complex 3D physics calculations."
    ],
    correctAnswerIndex: 1,
    explanation: "Singletons ensure that a class has only one instance and provides a global point of access to it. It's commonly used for persistent managers.",
    codeSnippet: "public static GameManager Instance { get; private set; }"
  },
  {
    id: "a2",
    category: Category.Architecture,
    difficulty: Difficulty.Medium,
    question: "Which C# feature is best used to decouple the sender of an event from the receiver?",
    options: [
      "Singletons.",
      "Static variables.",
      "Events and Delegates (Observer Pattern).",
      "Inheritance."
    ],
    correctAnswerIndex: 2,
    explanation: "Events allow an object to broadcast that something happened ('I died') without needing to know who is listening, reducing dependencies (coupling) between scripts.",
  },
  // Scripting
  {
    id: "s1",
    category: Category.Scripting,
    difficulty: Difficulty.Medium,
    question: "What does the [SerializeField] attribute do in C# Unity scripts?",
    options: [
      "It makes a private variable visible and editable in the Unity Inspector.",
      "It encrypts the variable so players can't cheat.",
      "It converts the script into a JSON file.",
      "It tells Unity to optimize the variable for mobile."
    ],
    correctAnswerIndex: 0,
    explanation: "SerializeField allows Unity to serialize a private field, making it editable in the Editor while keeping it encapsulated (private) from other scripts.",
  },
  {
    id: "s2",
    category: Category.Scripting,
    difficulty: Difficulty.Medium,
    question: "How do you pause execution within a Coroutine for a specific amount of time?",
    options: [
      "Thread.Sleep(1.0f);",
      "yield return new WaitForSeconds(1.0f);",
      "wait(1.0f);",
      "stop.Execution(1.0f);"
    ],
    correctAnswerIndex: 1,
    explanation: "Coroutines allow you to spread tasks across multiple frames. Using 'yield return new WaitForSeconds' tells Unity to pause the routine and resume it after the specified duration.",
    codeSnippet: "IEnumerator MyCoroutine() {\n    yield return new WaitForSeconds(2f);\n    Debug.Log(\"Done!\");\n}"
  },
  {
    id: "s3",
    category: Category.Scripting,
    difficulty: Difficulty.Hard,
    question: "Which keyword allows a child class to provide a specific implementation of a virtual method defined in its base class?",
    options: [
      "new",
      "static",
      "override",
      "abstract"
    ],
    correctAnswerIndex: 2,
    explanation: "The 'override' keyword is required to extend or modify the virtual or abstract implementation of an inherited method, property, or event.",
    codeSnippet: "public override void OnJump() {\n    base.OnJump();\n    // Extra logic here\n}"
  },
  {
    id: "s4",
    category: Category.Scripting,
    difficulty: Difficulty.Medium,
    question: "In C# for Unity, what is a key difference between a Class and a Struct?",
    options: [
      "Structs support inheritance, Classes do not.",
      "Classes are Reference types (Heap), Structs are Value types (Stack).",
      "Structs are used for MonoBehaviours.",
      "Classes are faster for small data like Vectors."
    ],
    correctAnswerIndex: 1,
    explanation: "Classes are reference types allocated on the Heap (subject to Garbage Collection). Structs are value types (Stack) and are generally better for small, short-lived data structures like Vector3.",
  },
  // UI
  {
    id: "u1",
    category: Category.UI,
    difficulty: Difficulty.Easy,
    question: "Which Canvas Render Mode causes UI elements to behave as if they were physical objects in the 3D scene?",
    options: ["Screen Space - Overlay", "Screen Space - Camera", "World Space", "Local Space"],
    correctAnswerIndex: 2,
    explanation: "World Space render mode makes the Canvas behave as any other object in the scene. The size of the UI will depend on its distance from the camera and its RectTransform settings.",
  },
  {
    id: "u2",
    category: Category.UI,
    difficulty: Difficulty.Medium,
    question: "If a transparent UI Panel is blocking mouse clicks to the game world, what is the most likely cause?",
    options: [
      "The Panel is missing a Collider.",
      "The 'Raycast Target' property is checked on the Image component.",
      "The Canvas Render Mode is set to World Space.",
      "The EventSystem is missing."
    ],
    correctAnswerIndex: 1,
    explanation: "Any UI element with 'Raycast Target' enabled will intercept pointer events. Uncheck this for visual-only elements like background panels or text that shouldn't block input.",
  },
  // Input
  {
    id: "i1",
    category: Category.Input,
    difficulty: Difficulty.Easy,
    question: "What is the primary difference between Input.GetAxis and Input.GetAxisRaw?",
    options: [
      "Input.GetAxis includes smoothing (interpolation), while GetAxisRaw returns values of exactly -1, 0, or 1.",
      "Input.GetAxisRaw is only for mouse input.",
      "Input.GetAxis is faster for performance.",
      "There is no difference; they are aliases."
    ],
    correctAnswerIndex: 0,
    explanation: "Input.GetAxis returns a smoothed value between -1 and 1 based on the 'sensitivity' and 'gravity' settings in the Input Manager. GetAxisRaw returns the 'raw' value immediately.",
    codeSnippet: "float move = Input.GetAxis(\"Horizontal\");"
  },
  {
    id: "i2",
    category: Category.Input,
    difficulty: Difficulty.Easy,
    question: "What is the difference between Input.GetKey() and Input.GetKeyDown()?",
    options: [
      "GetKey returns true every frame the key is held; GetKeyDown is true only on the first frame.",
      "GetKeyDown is for mouse buttons, GetKey is for keyboard.",
      "GetKey is used for 'press to jump', GetKeyDown for 'hold to sprint'.",
      "GetKeyDown waits for the key to be released."
    ],
    correctAnswerIndex: 0,
    explanation: "GetKey is used for continuous actions (like movement). GetKeyDown is used for single actions (like jumping or opening a menu) to prevent the action from firing multiple times per press.",
  },
  // Performance
  {
    id: "perf1",
    category: Category.Performance,
    difficulty: Difficulty.Hard,
    question: "Why is 'Object Pooling' considered a vital optimization technique for spawning many bullets or particles?",
    options: [
      "It reduces the number of draw calls in the scene.",
      "It avoids the high performance cost of frequent Instantiate() and Destroy() calls which trigger Garbage Collection.",
      "It automatically applies GPU instancing to all objects.",
      "It ensures that objects are always rendered in the correct order."
    ],
    correctAnswerIndex: 1,
    explanation: "Instantiating and Destroying objects frequently is expensive and leads to memory fragmentation/Garbage Collection spikes. Pooling reuses inactive objects from a list, significantly improving performance.",
  },
  {
    id: "perf2",
    category: Category.Performance,
    difficulty: Difficulty.Medium,
    question: "How do Sprite Atlases help optimize 2D games?",
    options: [
      "They compress images to be black and white.",
      "They combine multiple sprites into one texture to reduce Draw Calls (Batching).",
      "They automatically delete unused sprites.",
      "They increase the resolution of sprites."
    ],
    correctAnswerIndex: 1,
    explanation: "By packing multiple sprites into a single texture (Atlas), the GPU can render them all in one pass (Draw Call) if they share the same material, significantly improving performance.",
  },
  // Audio & Animation
  {
    id: "aa1",
    category: Category.AudioAnimation,
    difficulty: Difficulty.Medium,
    question: "How do you trigger a transition in the Animator Controller from a script using a 'Trigger' parameter named 'Jump'?",
    options: [
      "animator.Play(\"Jump\");",
      "animator.SetTrigger(\"Jump\");",
      "animator.SetBool(\"Jump\", true);",
      "animator.Fire(\"Jump\");"
    ],
    correctAnswerIndex: 1,
    explanation: "SetTrigger is used for parameters that should be reset immediately after being consumed by a transition in the Animator state machine.",
    codeSnippet: "private Animator anim;\n\nvoid Update() {\n    if (Input.GetKeyDown(KeyCode.Space))\n        anim.SetTrigger(\"Jump\");\n}"
  },
  {
    id: "aa2",
    category: Category.AudioAnimation,
    difficulty: Difficulty.Easy,
    question: "Why would you use AudioSource.PlayOneShot() instead of .Play()?",
    options: [
      "To play a sound on a loop.",
      "To stop the current sound.",
      "To play overlapping sounds (like rapid gunfire) without cutting each other off.",
      "To play background music."
    ],
    correctAnswerIndex: 2,
    explanation: "AudioSource.Play() interrupts the current clip. PlayOneShot() plays the sound 'on top' of existing sounds, which is essential for sound effects that happen frequently.",
  },
  // Debugging
  {
    id: "d1",
    category: Category.Debugging,
    difficulty: Difficulty.Easy,
    question: "What is the most performant way to check if a GameObject has a specific tag?",
    options: [
      "if (other.tag == \"Player\")",
      "if (other.CompareTag(\"Player\"))",
      "if (other.gameObject.name.Contains(\"Player\"))",
      "if (TagManager.Is(other, \"Player\"))"
    ],
    correctAnswerIndex: 1,
    explanation: "CompareTag is more efficient as it avoids the string allocation/copying that happens when using the .tag property directly.",
    codeSnippet: "void OnTriggerEnter(Collider other) {\n    if (other.CompareTag(\"Player\")) {\n        // Logic here\n    }\n}"
  },
  {
    id: "d2",
    category: Category.Debugging,
    difficulty: Difficulty.Easy,
    question: "If a sound effect plays continuously every frame (buzzing), what is the common error?",
    options: [
      "The volume is too high.",
      "The audio clip is corrupted.",
      "Calling .Play() inside Update() without checking if it's already playing.",
      "The AudioListener is missing."
    ],
    correctAnswerIndex: 2,
    explanation: "Update() runs every frame. Calling Play() unconditionally inside Update restarts the sound 60+ times a second, creating a buzzing artifact. Use a flag or check .isPlaying.",
  },
  // Scenarios
  {
    id: "sc1",
    category: Category.Scenarios,
    difficulty: Difficulty.Medium,
    question: "You want an object to move 10 units per second regardless of framerate. How should you calculate the movement vector?",
    options: [
      "transform.position += Vector3.right * 10;",
      "transform.position += Vector3.right * 10 * Time.deltaTime;",
      "transform.position += Vector3.right * 10 / Time.frameCount;",
      "transform.position += Vector3.right * 10 * Time.fixedTime;"
    ],
    correctAnswerIndex: 1,
    explanation: "Multiplying by Time.deltaTime converts a value from 'per frame' to 'per second', ensuring that movement speed remains consistent across different hardware performance levels.",
    codeSnippet: "void Update() {\n    float speed = 10f;\n    transform.Translate(Vector3.right * speed * Time.deltaTime);\n}"
  },
  {
    id: "sc2",
    category: Category.Scenarios,
    difficulty: Difficulty.Medium,
    question: "You need to create a hint system that appears after 5 seconds of inactivity. How would you implement the timer?",
    options: [
      "Use a while loop in Start().",
      "In Update, subtract Time.deltaTime from a timer variable, resetting it on any Input.",
      "Use Thread.Sleep(5000).",
      "Use a recursive function."
    ],
    correctAnswerIndex: 1,
    explanation: "Using Update with `timer -= Time.deltaTime` allows you to track time non-blockingly. You can reset `timer = 5f` whenever `Input.anyKey` is detected.",
  },
  // Deployment
  {
    id: "dep1",
    category: Category.Deployment,
    difficulty: Difficulty.Medium,
    question: "Which build setting is used to exclude unused code and reduce the final size of a mobile or WebGL application?",
    options: [
      "Development Build",
      "Managed Code Stripping",
      "Deep Profiling",
      "Incremental Build"
    ],
    correctAnswerIndex: 1,
    explanation: "Managed Code Stripping removes classes and methods from the Unity assemblies that are not being referenced, which significantly reduces the build footprint.",
  },
  {
    id: "dep2",
    category: Category.Deployment,
    difficulty: Difficulty.Hard,
    question: "What is IL2CPP and why is it important for mobile builds?",
    options: [
      "It's a texture compression format.",
      "It's a scripting backend that converts C# to C++ for better performance and 64-bit support.",
      "It stands for 'Integrated Level 2 Post Processing'.",
      "It is the legacy input system for Android."
    ],
    correctAnswerIndex: 1,
    explanation: "IL2CPP (Intermediate Language to C++) converts .NET bytecode to C++ source code, which is then compiled to native binary. This improves performance and is often required for stores (like Google Play's 64-bit requirement).",
  }
];

export const CATEGORY_METADATA = [
  { id: Category.Fundamentals, icon: "fa-cube", color: "from-blue-500 to-cyan-500" },
  { id: Category.Lifecycle, icon: "fa-sync", color: "from-purple-500 to-indigo-500" },
  { id: Category.Scripting, icon: "fa-code", color: "from-emerald-500 to-teal-500" },
  { id: Category.UI, icon: "fa-window-maximize", color: "from-pink-500 to-rose-500" },
  { id: Category.Physics, icon: "fa-atom", color: "from-orange-500 to-amber-500" },
  { id: Category.Architecture, icon: "fa-sitemap", color: "from-indigo-600 to-blue-700" },
  { id: Category.Performance, icon: "fa-bolt", color: "from-yellow-400 to-orange-500" },
  { id: Category.AudioAnimation, icon: "fa-music", color: "from-purple-600 to-pink-600" },
  { id: Category.Debugging, icon: "fa-bug", color: "from-red-500 to-orange-600" },
  { id: Category.Deployment, icon: "fa-rocket", color: "from-cyan-600 to-blue-600" },
  { id: Category.Scenarios, icon: "fa-lightbulb", color: "from-violet-500 to-purple-600" },
];
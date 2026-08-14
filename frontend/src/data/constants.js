import { aptitudeProblems } from './aptitudeProblems';
import { technicalProblems } from './technicalProblems';
import { hrProblems } from './hrProblems';
import { dsaProblems } from './dsaProblems';

export const API_URL = 'http://localhost:5001/api'; // Changed to 5001 for Node.js

export const problemsDB = {
    aptitude: aptitudeProblems,
    technical: technicalProblems,
    hr: hrProblems,
    dsa: dsaProblems
};
window.problemsDB = problemsDB;

function syncProgress(topicId, completed) {
    const userId = localStorage.getItem('userId');
    if (!userId) return;

    fetch(`${API_URL}/progress`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: userId, topic_id: topicId, completed: completed })
    }).catch(console.error);
}

let jobData = [];
let companyData = [];
let liveJobs = [];
let isLiveMode = false;

export const practiceData = {
    "Aptitude": window.problemsDB.aptitude,
    "Technical": window.problemsDB.technical,
    "HR": window.problemsDB.hr.map(p => ({ ...p, problem: p.title })),
    "DSA": window.problemsDB.dsa.map(p => ({ ...p, problem: p.title }))
};

export const studyMaterial = {
    "Aptitude": [
        { title: "Quantitative Aptitude", desc: "Master numbers, percentages, and profit/loss.", items: ["Number System & HCF/LCM", "Percentage & Average", "Ratio, Proportion & Ages", "Profit, Loss & Discount", "Simple & Compound Interest", "Time & Work / Pipes & Cisterns", "Speed, Time & Distance", "Trains, Boats & Streams", "Permutations & Combinations", "Probability Foundations"] },
        { title: "Logical Reasoning", desc: "Sharpen your analytical thinking skills.", items: ["Blood Relations", "Coding-Decoding", "Syllogism", "Number & Alpha Series", "Direction Sense", "Puzzles"] },
        { title: "Verbal Ability", desc: "Improve your English comprehension.", items: ["Sentence Completion", "Synonyms & Antonyms", "Reading Passages", "Error Detection", "Idioms & Phrases", "Para Jumbles"] },
        { title: "Data Interpretation", desc: "Learn to analyze and interpret complex data.", items: ["Bar Graphs", "Pie Charts", "Line Graphs", "Table Charts", "Caselets"] }
    ],
    "DSA": [
        { title: "Array & Strings", desc: "Foundational data structures for every interview.", items: ["Two Pointers", "Sliding Window", "String Manipulation", "Prefix Sum", "Subarrays & Substrings"] },
        { title: "Linked Lists", desc: "Understanding pointers and memory links.", items: ["Singly vs Doubly", "Floyd's Cycle Detection", "Reverse & Merge", "Circular Linked List"] },
        { title: "Trees & Heaps", desc: "Hierarchical data and priority management.", items: ["Binary Search Trees", "Tree Traversals (BFS/DFS)", "Heapify & Priority Queue", "Balanced Trees (AVL/Red-Black)"] },
        { title: "Graphs", desc: "Mastering connectivity and shortest paths.", items: ["Graph Representation (Adj Matrix/List)", "BFS/DFS on Graphs", "Dijkstra's Algorithm", "Minimum Spanning Tree (Kruskal/Prim)"] },
        { title: "Dynamic Programming", desc: "The ultimate optimization technique.", items: ["Knapsack Problem", "Longest Common Subsequence", "Memoization vs Tabulation", "Matrix Chain Multiplication"] },
        { title: "Advanced Algorithms", desc: "Recursion, Backtracking, and Greedy.", items: ["N-Queens Problem", "Sudoku Solver", "Greedy Choice Property", "Trie & Segment Trees"] }
    ],
    "Technical": [
        { title: "Operating Systems", desc: "Core concepts of process and memory.", items: ["Process Scheduling", "Memory Management & Paging", "Deadlocks & Semaphores", "CPU Architecture", "File Systems"] },
        { title: "DBMS & SQL", desc: "Managing and querying databases efficiently.", items: ["SQL Joins & Subqueries", "Normalization (1NF-BCNF)", "Indexing & B-Trees", "ACID Properties", "Transactions & Locks"] },
        { title: "Computer Networks", desc: "How computers communicate in a network.", items: ["OSI & TCP/IP Model", "HTTP/HTTPS & SSL/TLS", "DNS & IP Addressing", "Firewalls & Security", "Routing Protocols"] },
        { title: "Language Proficiency", desc: "Deep dive into your primary language.", items: ["Java (JVM/Collections)", "C++ (Pointers/STL)", "Python (Decorators/GIL)", "OOPS Principles", "Solid Principles"] },
        { title: "System Design", desc: "Building scalable and robust systems.", items: ["Microservices vs Monolith", "Load Balancing", "Consistent Hashing", "Database Sharding", "Caching (Redis/CDN)"] },
        { title: "Modern Web Tech", desc: "Frontend and Backend architectures.", items: ["React Virtual DOM", "Node.js Event Loop", "REST vs GraphQL", "DOM & Browser APIs", "Authentication (JWT/OAuth)"] }
    ],
    "HR": [
        { title: "Behavioral Prep", desc: "Mastering the 'Me' and 'Team' stories.", items: ["Self Introduction (Elevator Pitch)", "Strengths & Weaknesses", "STAR Method", "Handling Team Conflicts", "Leadership Examples"] },
        { title: "Company Research", desc: "How to stand out in front of recruiters.", items: ["Reading Financial Reports", "Founder's Vision", "Recent Company Mergers", "Team Culture Check", "Market Competitors"] },
        { title: "Career Positioning", desc: "Building your professional brand.", items: ["Resume ATS Optimization", "LinkedIn Branding", "Portfolio Development", "GitHub Presentation", "Personal Projects Narrative"] },
        { title: "Soft Skills & Etiquette", desc: "Mastering the non-technical side.", items: ["Body Language & Dress Code", "Salary Negotiation", "Effective Communication", "Stress-Handling Triggers", "Post-Interview Follow-up"] },
        { title: "Mock Interview Strategy", desc: "Simulating the real-world pressure.", items: ["Preparation Checklist", "Time Management", "Handling Unknown Questions", "Mock Interview Platforms", "Feedback Incorporation"] }
    ]
};

export const detailedNotesDB = {
    "Quantitative Aptitude": `
        <div style="color: white; line-height: 1.8; font-size: 1.05rem;">
            <h3 style="color: var(--primary); margin-top: 1rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">1. Number System & HCF/LCM</h3>
            <p><strong>Prime Numbers:</strong> Numbers with exactly two factors (1 and itself).</p>
            <p><strong>Divisibility Rules:</strong> By 3 & 9: Sum of digits must be divisible by 3 or 9. By 4: Last two digits divisible by 4.</p>
            <p><strong>HCF & LCM Rule:</strong> HCF(a, b) × LCM(a, b) = a × b.</p>
            
            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">2. Percentage & Average</h3>
            <p><strong>Percentage Increase/Decrease:</strong> ((Final - Initial) / Initial) × 100.</p>
            <p><strong>Successive Percentage:</strong> Net Change = a + b + (ab/100).</p>
            <p><strong>Average Speed:</strong> If a person travels a distance at speed <i>x</i> and returns at speed <i>y</i>, Average Speed = (2xy) / (x + y).</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">3. Ratio, Proportion & Ages</h3>
            <p><strong>Proportion:</strong> If a:b :: c:d, then Product of Extremes (a×d) = Product of Means (b×c).</p>
            <p><strong>Ages Concept:</strong> The absolute difference in ages between two people remains constant throughout their lives regardless of the years passed.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">4. Profit, Loss & Discount</h3>
            <p><strong>Profit %:</strong> (Profit / Cost Price) × 100.</p>
            <p><strong>Loss %:</strong> (Loss / Cost Price) × 100.</p>
            <p><strong>Discount:</strong> Always calculated on the Marked Price (MP). SP = MP - Discount.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">5. Simple & Compound Interest</h3>
            <p><strong>Simple Interest (SI):</strong> (P × R × T) / 100.</p>
            <p><strong>Compound Interest (CI):</strong> P(1 + R/100)^T - P.</p>
            <p><strong>Difference Formula:</strong> The difference between CI and SI for 2 years is P(R/100)².</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">6. Time & Work / Pipes & Cisterns</h3>
            <p><strong>Efficiency:</strong> Efficiency is inversely proportional to Time.</p>
            <p><strong>Rule of Thumb:</strong> If A can do a work in X days and B in Y days, together they take (X×Y)/(X+Y) days.</p>
            <p><strong>Pipes:</strong> Inlet pipes do positive work. Outlet pipes do negative work. Net work = 1/Inlet - 1/Outlet.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">7. Speed, Time & Distance</h3>
            <p><strong>Basic Formula:</strong> Distance = Speed × Time.</p>
            <p><strong>Relative Speed:</strong> Same direction = (a - b). Opposite direction = (a + b).</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">8. Trains, Boats & Streams</h3>
            <p><strong>Trains:</strong> Crossing a pole: Distance = Train Length. Crossing a platform: Distance = Train Length + Platform Length.</p>
            <p><strong>Boats:</strong> Upstream Speed (against flow) = Boat Speed - Stream Speed. Downstream Speed (with flow) = Boat Speed + Stream Speed.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">9. Permutations & Combinations</h3>
            <p><strong>Permutations (Arrangement matters):</strong> nPr = n! / (n-r)!.</p>
            <p><strong>Combinations (Selection only):</strong> nCr = n! / (r! × (n-r)!).</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">10. Probability Foundations</h3>
            <p><strong>Probability:</strong> Number of Favorable Outcomes / Total Number of Outcomes.</p>
            <p><strong>Mutually Exclusive Events:</strong> P(A or B) = P(A) + P(B).</p>
        </div>
    `,
    "Logical Reasoning": `
        <div style="color: white; line-height: 1.8; font-size: 1.05rem;">
            <h3 style="color: var(--primary); margin-top: 1rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">1. Blood Relations</h3>
            <p><strong>Core Concept:</strong> Always draw a family tree. Use squares for males, circles for females. Horizontal lines for siblings, vertical for generations, and double lines for married couples.</p>
            <p><strong>Common Traps:</strong> "Only son" vs "Only child". "Cousin" implies neither brother nor sister.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">2. Coding-Decoding</h3>
            <p><strong>Alphabet Positions:</strong> Memorize A=1 to Z=26 and backwards (Z=1 to A=26). Tip: E(5) J(10) O(15) T(20) Y(25).</p>
            <p><strong>Pattern Types:</strong> Letter shifting (+1, -2), Reverse order mapping, Number symbol mapping, and Matrix coding.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">3. Syllogism</h3>
            <p><strong>Venn Diagrams:</strong> Always draw Venn Diagrams. "All A are B" (Circle A inside B). "Some A are B" (Overlapping circles).</p>
            <p><strong>Possibility Cases:</strong> If something is NOT explicitly stated or contradicted, it IS a possibility. Do not assume facts.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">4. Number & Alpha Series</h3>
            <p><strong>Differences & Ratios:</strong> Always check the difference between consecutive terms. If differences are large, check squares, cubes, or multiplication patterns.</p>
            <p><strong>Fibonacci Logic:</strong> Sometimes the next term is the sum or product of the previous two terms.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">5. Direction Sense</h3>
            <p><strong>The Compass:</strong> N (Top), S (Bottom), E (Right), W (Left). Sun rises in East (Shadow falls West in morning), sets in West.</p>
            <p><strong>Pythagoras Theorem:</strong> Shortest distance = √(Base² + Height²).</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">6. Puzzles</h3>
            <p><strong>Linear Arrangement:</strong> Start with definite statements (e.g., "A sits at the extreme right end").</p>
            <p><strong>Circular Arrangement:</strong> Draw a circle, mark the seats. Carefully note "Facing Center" vs "Facing Outside" (changes Left/Right meaning).</p>
        </div>
    `,
    "Verbal Ability": `
        <div style="color: white; line-height: 1.8; font-size: 1.05rem;">
            <h3 style="color: var(--primary); margin-top: 1rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">1. Sentence Completion</h3>
            <p><strong>Context Clues:</strong> Look for transition words like 'however', 'although' (contrast) or 'furthermore', 'similarly' (support).</p>
            <p><strong>Tone:</strong> Determine if the sentence requires a positive, negative, or neutral word before looking at options.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">2. Synonyms & Antonyms</h3>
            <p><strong>Root Words:</strong> Learn common Latin/Greek roots. For example, "bene-" (good), "mal-" (bad).</p>
            <p><strong>Elimination:</strong> Often, two options mean the exact same thing—they can usually both be eliminated.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">3. Reading Passages</h3>
            <p><strong>First Pass:</strong> Read the first and last paragraph to understand the main idea and author's tone. Skim the middle.</p>
            <p><strong>Question Types:</strong> Fact-based (direct lookup), Inference-based (what is implied), Main Idea (overall summary).</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">4. Error Detection</h3>
            <p><strong>Subject-Verb Agreement:</strong> The most common error. Singular subjects need singular verbs.</p>
            <p><strong>Parallelism:</strong> Items in a list must have the same grammatical form (e.g., "running, jumping, and swimming").</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">5. Idioms & Phrases</h3>
            <p><strong>Literal vs Figurative:</strong> Idioms rarely mean what they literally say. E.g., "Bite the bullet" means enduring a painful situation.</p>
            <p><strong>Usage:</strong> Best learned through reading contexts rather than memorizing dry lists.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">6. Para Jumbles</h3>
            <p><strong>Opening Sentences:</strong> Look for independent sentences that introduce a noun or concept. Eliminate sentences starting with pronouns (He, They, It) or conjunctions (But, So).</p>
            <p><strong>Mandatory Pairs:</strong> Find two sentences that MUST go together (e.g., cause and effect, or full name then acronym).</p>
        </div>
    `,
    "Data Interpretation": `
        <div style="color: white; line-height: 1.8; font-size: 1.05rem;">
            <h3 style="color: var(--primary); margin-top: 1rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">1. Bar Graphs</h3>
            <p><strong>Visual Comparison:</strong> Great for comparing discrete categories. Look at the axes carefully (are units in thousands? millions?).</p>
            <p><strong>Calculations:</strong> Often involve finding the ratio of two bars or calculating the average over a time period.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">2. Pie Charts</h3>
            <p><strong>Degree to Percentage:</strong> Total circle = 360° = 100%. Therefore, 1% = 3.6°. Conversely, Central Angle = (Value / Total Value) × 360°.</p>
            <p><strong>Multi-Pie Charts:</strong> Always check if the base total of two different pie charts is the same before comparing their slices directly.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">3. Line Graphs</h3>
            <p><strong>Trends:</strong> Used to show continuous data over time. Steep slopes mean rapid changes; flat lines mean stagnation.</p>
            <p><strong>Intersections:</strong> Where two lines cross indicates a point where both quantities were exactly equal.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">4. Table Charts</h3>
            <p><strong>Data Density:</strong> Tables contain exact numbers but are harder to parse quickly. Scan the column and row headers first.</p>
            <p><strong>Approximation:</strong> Do not calculate exact decimal values unless options are very close. Round off large numbers (e.g., 41,203 -> 41k) to save time.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">5. Caselets (Paragraph DI)</h3>
            <p><strong>Structure:</strong> Data is given in paragraph form. Your first step MUST be converting the text into a neat Table or Venn Diagram.</p>
            <p><strong>Variables:</strong> Write down equations as you read. E.g., "Boys are 20 more than girls" -> B = G + 20.</p>
        </div>
    `,
    "Array & Strings": `
        <div style="color: white; line-height: 1.8; font-size: 1.05rem;">
            <h3 style="color: var(--primary); margin-top: 1rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">1. Two Pointers</h3>
            <p><strong>Concept:</strong> Use two indices (usually left and right) to iterate through an array. Best used for sorted arrays (e.g., finding pairs that sum to a target).</p>
            <p><strong>Time Complexity:</strong> O(N) compared to O(N²) for nested loops.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">2. Sliding Window</h3>
            <p><strong>Fixed Window:</strong> Maintain a window of size K and move it one element at a time (e.g., Max sum subarray of size K).</p>
            <p><strong>Dynamic Window:</strong> Expand window with right pointer, shrink with left pointer to satisfy a condition (e.g., Longest substring without repeating characters).</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">3. Prefix Sum</h3>
            <p><strong>Concept:</strong> Precompute the cumulative sum of an array. To find the sum of any subarray [L, R], simply compute prefix[R] - prefix[L-1].</p>
            <p><strong>Time Complexity:</strong> O(1) query time after O(N) preprocessing.</p>
        </div>
    `,
    "Linked Lists": `
        <div style="color: white; line-height: 1.8; font-size: 1.05rem;">
            <h3 style="color: var(--primary); margin-top: 1rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">1. Singly vs Doubly</h3>
            <p><strong>Singly Linked List:</strong> Each node has data and a 'next' pointer. Forward traversal only.</p>
            <p><strong>Doubly Linked List:</strong> Has 'prev' and 'next' pointers. Allows backward traversal but uses more memory.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">2. Floyd's Cycle Detection (Tortoise & Hare)</h3>
            <p><strong>Concept:</strong> Use a slow pointer (moves 1 step) and a fast pointer (moves 2 steps). If they meet, a cycle exists.</p>
            <p><strong>Cycle Start:</strong> Once they meet, move one pointer to head and move both at 1 step. Where they meet again is the start of the cycle.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">3. Reverse & Merge</h3>
            <p><strong>Reverse:</strong> Use three pointers: prev, curr, and next. Iterate: next = curr.next; curr.next = prev; prev = curr; curr = next.</p>
            <p><strong>Merge Sorted Lists:</strong> Use a dummy node and a tail pointer. Compare heads of both lists and attach the smaller one to tail.</p>
        </div>
    `,
    "Trees & Heaps": `
        <div style="color: white; line-height: 1.8; font-size: 1.05rem;">
            <h3 style="color: var(--primary); margin-top: 1rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">1. Binary Search Trees (BST)</h3>
            <p><strong>Property:</strong> Left child &lt; Parent &lt; Right child.</p>
            <p><strong>Inorder Traversal:</strong> Visiting Left -> Root -> Right in a BST yields sorted order.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">2. Tree Traversals</h3>
            <p><strong>BFS (Level Order):</strong> Use a Queue. Process node, enqueue children.</p>
            <p><strong>DFS:</strong> Preorder (Root, L, R), Inorder (L, Root, R), Postorder (L, R, Root). Implemented via Recursion or Stack.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">3. Heaps (Priority Queues)</h3>
            <p><strong>Min-Heap:</strong> Parent is smaller than children. Root is minimum. Used to find K-th largest elements.</p>
            <p><strong>Max-Heap:</strong> Parent is larger than children. Root is maximum. Used to find K-th smallest elements.</p>
        </div>
    `,
    "Graphs": `
        <div style="color: white; line-height: 1.8; font-size: 1.05rem;">
            <h3 style="color: var(--primary); margin-top: 1rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">1. Representation</h3>
            <p><strong>Adjacency Matrix:</strong> 2D array. Fast O(1) edge lookup, but O(V²) space. Bad for sparse graphs.</p>
            <p><strong>Adjacency List:</strong> Array of lists. O(V + E) space. Best for sparse graphs and traversals.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">2. BFS vs DFS</h3>
            <p><strong>BFS:</strong> Uses a Queue. Explores level by level. Best for finding Shortest Path in unweighted graphs.</p>
            <p><strong>DFS:</strong> Uses a Stack/Recursion. Explores as deep as possible. Best for Cycle Detection and Topological Sort.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">3. Shortest Paths & MST</h3>
            <p><strong>Dijkstra's Algorithm:</strong> Finds shortest path from single source to all nodes. Uses Min-Heap. Cannot handle negative weights.</p>
            <p><strong>Kruskal's & Prim's:</strong> Algorithms to find Minimum Spanning Tree (subset of edges connecting all vertices with minimum total weight).</p>
        </div>
    `,
    "Dynamic Programming": `
        <div style="color: white; line-height: 1.8; font-size: 1.05rem;">
            <h3 style="color: var(--primary); margin-top: 1rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">1. Memoization vs Tabulation</h3>
            <p><strong>Memoization (Top-Down):</strong> Recursive approach. Cache results of subproblems in an array/map to avoid redundant work.</p>
            <p><strong>Tabulation (Bottom-Up):</strong> Iterative approach. Build a DP table from smallest subproblems up to the final answer.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">2. Knapsack Problem</h3>
            <p><strong>0/1 Knapsack:</strong> Include or exclude an item. DP state: dp[i][W] = max(dp[i-1][W], val[i] + dp[i-1][W-wt[i]]).</p>
            <p><strong>Unbounded Knapsack:</strong> Items can be chosen multiple times.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">3. Longest Common Subsequence (LCS)</h3>
            <p><strong>Concept:</strong> Find longest sequence present in both strings in the same order. If chars match: 1 + dp[i-1][j-1]. If not: max(dp[i-1][j], dp[i][j-1]).</p>
        </div>
    `,
    "Advanced Algorithms": `
        <div style="color: white; line-height: 1.8; font-size: 1.05rem;">
            <h3 style="color: var(--primary); margin-top: 1rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">1. Backtracking</h3>
            <p><strong>Concept:</strong> Explore all possibilities. If a path fails, "backtrack" to the previous step and try another path (e.g., N-Queens, Sudoku).</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">2. Greedy Algorithms</h3>
            <p><strong>Concept:</strong> Make the locally optimal choice at each step hoping to find the global optimum (e.g., Activity Selection, Huffman Coding).</p>
            <p><strong>Warning:</strong> Does not always yield the correct answer. The problem MUST have the "Greedy Choice Property".</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">3. Tries & Segment Trees</h3>
            <p><strong>Trie (Prefix Tree):</strong> Fast string searching. O(L) time where L is string length. Great for Auto-complete features.</p>
            <p><strong>Segment Tree:</strong> Perfect for range queries (Sum, Min, Max from index L to R) and point updates in O(log N) time.</p>
        </div>
    `,
    "Operating Systems": `
        <div style="color: white; line-height: 1.8; font-size: 1.05rem;">
            <h3 style="color: var(--primary); margin-top: 1rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">1. Process vs Thread</h3>
            <p><strong>Process:</strong> Heavyweight. Has its own memory space and PCB (Process Control Block). IPC (Inter-Process Communication) is slower.</p>
            <p><strong>Thread:</strong> Lightweight. Shares memory, code, and data with other threads of the same process. Context switching is faster.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">2. CPU Scheduling</h3>
            <p><strong>Algorithms:</strong> FCFS (First Come First Serve), SJF (Shortest Job First - can cause starvation), Round Robin (Time quantum based), Priority Scheduling.</p>
            <p><strong>Concepts:</strong> Turnaround Time (Completion - Arrival) vs Waiting Time (Turnaround - Burst).</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">3. Deadlocks & Semaphores</h3>
            <p><strong>Deadlock Conditions (Coffman):</strong> Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait. ALL 4 must hold for a deadlock.</p>
            <p><strong>Semaphores:</strong> Synchronization tool. Wait (P) decreases the value, Signal (V) increases it. Mutex is a binary semaphore.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">4. Memory Management & Paging</h3>
            <p><strong>Paging:</strong> Divides logical memory into Pages and physical memory into Frames. Solves external fragmentation.</p>
            <p><strong>Virtual Memory:</strong> Allows execution of processes not completely in memory. Uses Page Replacement Algorithms (LRU, FIFO, Optimal).</p>
        </div>
    `,
    "DBMS & SQL": `
        <div style="color: white; line-height: 1.8; font-size: 1.05rem;">
            <h3 style="color: var(--primary); margin-top: 1rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">1. ACID Properties</h3>
            <p><strong>Atomicity:</strong> "All or Nothing". Transactions cannot be partially completed.</p>
            <p><strong>Consistency:</strong> Database remains in a valid state before and after the transaction.</p>
            <p><strong>Isolation:</strong> Concurrent transactions don't interfere with each other.</p>
            <p><strong>Durability:</strong> Once committed, data is saved permanently, even in a crash.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">2. Normalization (1NF to BCNF)</h3>
            <p><strong>1NF:</strong> No multi-valued attributes. Atomic domains.</p>
            <p><strong>2NF:</strong> 1NF + No partial dependency (non-prime attributes fully depend on Candidate Key).</p>
            <p><strong>3NF:</strong> 2NF + No transitive dependency (non-prime attributes do not depend on other non-prime attributes).</p>
            <p><strong>BCNF:</strong> Stricter 3NF. For every dependency X->Y, X MUST be a superkey.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">3. SQL Joins & Subqueries</h3>
            <p><strong>INNER JOIN:</strong> Returns records with matching values in both tables.</p>
            <p><strong>LEFT/RIGHT JOIN:</strong> Returns all records from the left/right table, plus matched records from the other.</p>
            <p><strong>FULL OUTER JOIN:</strong> Returns all records when there is a match in either table.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">4. Indexing & B-Trees</h3>
            <p><strong>Indexing:</strong> Data structure to improve speed of data retrieval (like a book index). Clustered (alters physical order) vs Non-Clustered.</p>
            <p><strong>B-Trees / B+ Trees:</strong> Self-balancing trees used by SQL engines to keep index searches at O(log N) operations.</p>
        </div>
    `,
    "Computer Networks": `
        <div style="color: white; line-height: 1.8; font-size: 1.05rem;">
            <h3 style="color: var(--primary); margin-top: 1rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">1. OSI & TCP/IP Model</h3>
            <p><strong>OSI (7 Layers):</strong> Physical, Data Link, Network, Transport, Session, Presentation, Application. (Please Do Not Throw Sausage Pizza Away).</p>
            <p><strong>TCP/IP (4 Layers):</strong> Network Access, Internet, Transport, Application.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">2. TCP vs UDP</h3>
            <p><strong>TCP:</strong> Connection-oriented, reliable, guarantees delivery (3-way handshake). Slower. (e.g., HTTP, FTP).</p>
            <p><strong>UDP:</strong> Connectionless, unreliable, no acknowledgment. Fast. (e.g., Video streaming, VoIP, Gaming).</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">3. HTTP/HTTPS & DNS</h3>
            <p><strong>HTTP vs HTTPS:</strong> HTTPS adds SSL/TLS encryption layer over HTTP to secure data in transit over port 443.</p>
            <p><strong>DNS:</strong> Domain Name System. Translates human-readable names (google.com) into IP addresses (142.250.190.46).</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">4. IP Addressing & Subnetting</h3>
            <p><strong>IPv4 vs IPv6:</strong> IPv4 is 32-bit. IPv6 is 128-bit (to solve address exhaustion).</p>
            <p><strong>MAC Address:</strong> 48-bit physical hardware address assigned by the manufacturer.</p>
        </div>
    `,
    "Language Proficiency": `
        <div style="color: white; line-height: 1.8; font-size: 1.05rem;">
            <h3 style="color: var(--primary); margin-top: 1rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">1. OOPS Principles</h3>
            <p><strong>Encapsulation:</strong> Wrapping data and code together. Hiding internal state (e.g., private variables with getters/setters).</p>
            <p><strong>Abstraction:</strong> Hiding complex implementation details and showing only functionality (e.g., Abstract Classes, Interfaces).</p>
            <p><strong>Inheritance:</strong> Mechanism where a new class acquires properties of an existing class. Promotes code reusability.</p>
            <p><strong>Polymorphism:</strong> Ability to take many forms. Compile-time (Method Overloading) vs Run-time (Method Overriding).</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">2. SOLID Principles</h3>
            <p><strong>S</strong>ingle Responsibility: A class should have only one reason to change.</p>
            <p><strong>O</strong>pen/Closed: Software entities should be open for extension, but closed for modification.</p>
            <p><strong>L</strong>iskov Substitution: Objects of a superclass shall be replaceable with objects of its subclasses without breaking the app.</p>
            <p><strong>I</strong>nterface Segregation: No client should be forced to depend on methods it does not use.</p>
            <p><strong>D</strong>ependency Inversion: High-level modules should not depend on low-level modules. Both should depend on abstractions.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">3. Language Internals (e.g., Java)</h3>
            <p><strong>JVM Architecture:</strong> Class Loader, Memory Area (Heap, Stack, Method Area), Execution Engine (JIT Compiler, Garbage Collector).</p>
            <p><strong>Garbage Collection:</strong> Automatic memory management. Mark-and-Sweep algorithm. You cannot force GC, only request it via System.gc().</p>
        </div>
    `,
    "System Design": `
        <div style="color: white; line-height: 1.8; font-size: 1.05rem;">
            <h3 style="color: var(--primary); margin-top: 1rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">1. Monolith vs Microservices</h3>
            <p><strong>Monolith:</strong> All code in a single deployable unit. Easy to start, hard to scale independently, tight coupling.</p>
            <p><strong>Microservices:</strong> Application broken into small, independent services communicating via APIs. Harder to orchestrate, easy to scale.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">2. Load Balancing</h3>
            <p><strong>Concept:</strong> Distributing incoming network traffic across a group of servers.</p>
            <p><strong>Algorithms:</strong> Round Robin, Least Connections, IP Hash. Can be hardware or software (Nginx, HAProxy).</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">3. Caching & CDN</h3>
            <p><strong>Caching (Redis/Memcached):</strong> Storing frequently accessed data in memory (RAM) to avoid expensive database queries.</p>
            <p><strong>CDN (Content Delivery Network):</strong> Geographically distributed servers that cache static assets (Images, Videos) closer to the user to reduce latency.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">4. Database Sharding & Partitioning</h3>
            <p><strong>Horizontal Partitioning (Sharding):</strong> Splitting rows of a table across multiple database nodes to scale horizontally.</p>
            <p><strong>Consistent Hashing:</strong> Algorithm used in distributed hashing to minimize data reorganization when nodes are added or removed.</p>
        </div>
    `,
    "Modern Web Tech": `
        <div style="color: white; line-height: 1.8; font-size: 1.05rem;">
            <h3 style="color: var(--primary); margin-top: 1rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">1. Frontend (React)</h3>
            <p><strong>Virtual DOM:</strong> A lightweight JavaScript representation of the actual DOM. React uses a diffing algorithm to update only what changed, improving performance.</p>
            <p><strong>State vs Props:</strong> State is internal and mutable. Props are passed from parent to child and are read-only.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">2. Backend (Node.js)</h3>
            <p><strong>Event Loop:</strong> Node.js is single-threaded. The event loop allows it to perform non-blocking I/O operations by offloading tasks to the system kernel.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">3. REST vs GraphQL</h3>
            <p><strong>REST:</strong> Multiple endpoints (e.g., /users, /posts). Standard HTTP methods (GET, POST). Can suffer from over-fetching or under-fetching.</p>
            <p><strong>GraphQL:</strong> Single endpoint. The client specifies exactly what data it needs. Solves over-fetching.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">4. Authentication</h3>
            <p><strong>JWT (JSON Web Tokens):</strong> Stateless authentication. Server issues a token, client stores it and sends it via Headers. Not stored in DB.</p>
            <p><strong>OAuth:</strong> Authorization framework (e.g., "Login with Google") allowing third-party applications to access user data without exposing passwords.</p>
        </div>
    `,
    "Behavioral Prep": `
        <div style="color: white; line-height: 1.8; font-size: 1.05rem;">
            <h3 style="color: var(--primary); margin-top: 1rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">1. Self Introduction (Elevator Pitch)</h3>
            <p><strong>Formula:</strong> Present -> Past -> Future. State your current role/education, highlight 2-3 major past achievements, and explain why you're excited about this specific opportunity.</p>
            <p><strong>Keep it crisp:</strong> Aim for 60-90 seconds. Do not recite your entire resume.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">2. The STAR Method</h3>
            <p><strong>Situation:</strong> Set the scene and give the necessary details of your example.</p>
            <p><strong>Task:</strong> Describe what your responsibility was in that situation.</p>
            <p><strong>Action:</strong> Explain exactly what steps YOU took to address it. Focus on "I", not "We".</p>
            <p><strong>Result:</strong> Share what outcomes your actions achieved (use quantifiable metrics if possible).</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">3. Handling Team Conflicts</h3>
            <p><strong>Key approach:</strong> Never badmouth previous colleagues. Show empathy, active listening, and a focus on resolving the issue for the sake of the project's success.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">4. Strengths & Weaknesses</h3>
            <p><strong>Weaknesses:</strong> Pick a real (but non-fatal) weakness and immediately follow up with the actionable steps you are currently taking to improve it.</p>
        </div>
    `,
    "Company Research": `
        <div style="color: white; line-height: 1.8; font-size: 1.05rem;">
            <h3 style="color: var(--primary); margin-top: 1rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">1. Founder's Vision & Values</h3>
            <p><strong>Why it matters:</strong> Interviewers want candidates who align with their core values. Read their "About Us" page and reference it naturally during the interview.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">2. Reading Financials & Mergers</h3>
            <p><strong>Stay Updated:</strong> Knowing if the company recently acquired another startup or posted record profits shows you are genuinely invested in their business trajectory.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">3. Market Competitors</h3>
            <p><strong>The Landscape:</strong> Know who their top 2 competitors are. If asked "How can we improve?", comparing a feature to a competitor (constructively) shows deep market understanding.</p>
        </div>
    `,
    "Career Positioning": `
        <div style="color: white; line-height: 1.8; font-size: 1.05rem;">
            <h3 style="color: var(--primary); margin-top: 1rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">1. Resume ATS Optimization</h3>
            <p><strong>ATS (Applicant Tracking System):</strong> Use standard headings (Experience, Education). Avoid fancy graphics or columns. Include exact keywords from the job description.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">2. LinkedIn & GitHub Branding</h3>
            <p><strong>LinkedIn:</strong> Have a professional headshot, a clear headline (e.g., "Software Engineer | React & Node"), and detailed bullet points for experiences.</p>
            <p><strong>GitHub:</strong> Pin your top 4-6 projects. Ensure they have well-written, professional README files with screenshots and setup instructions.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">3. Personal Projects Narrative</h3>
            <p><strong>The Story:</strong> Don't just list technologies. Explain WHY you built it, what problem it solves, and the hardest technical challenge you overcame while building it.</p>
        </div>
    `,
    "Soft Skills & Etiquette": `
        <div style="color: white; line-height: 1.8; font-size: 1.05rem;">
            <h3 style="color: var(--primary); margin-top: 1rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">1. Body Language & Dress Code</h3>
            <p><strong>Virtual:</strong> Look into the camera (not at the screen) to simulate eye contact. Ensure good lighting and a clean background.</p>
            <p><strong>In-Person:</strong> Firm handshake, good posture, and dress one level above the company's daily dress code (e.g., business casual if they wear t-shirts).</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">2. Effective Communication</h3>
            <p><strong>Think Out Loud:</strong> Especially in technical interviews. Silence is deadly. Talk through your thought process so the interviewer can guide you if you stray.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">3. Post-Interview Follow-up</h3>
            <p><strong>The Thank You Note:</strong> Send a brief email within 24 hours thanking them for their time. Mention one specific thing you enjoyed discussing to make it personal.</p>
        </div>
    `,
    "Mock Interview Strategy": `
        <div style="color: white; line-height: 1.8; font-size: 1.05rem;">
            <h3 style="color: var(--primary); margin-top: 1rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">1. Simulating Pressure</h3>
            <p><strong>Why Mock?</strong> Coding alone is easy. Coding while explaining your thoughts to a stranger is hard. Practice on platforms like Pramp or Interviewing.io.</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">2. Handling Unknown Questions</h3>
            <p><strong>Don't Panic:</strong> It's okay to say "I'm not entirely familiar with that specific framework, but based on my knowledge of X, I would assume..."</p>

            <h3 style="color: var(--primary); margin-top: 2.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">3. Time Management</h3>
            <p><strong>Pacing:</strong> Spend 5 mins clarifying the question, 15-20 mins coding, and the last 10 mins dry-running your code and discussing edge cases/complexity.</p>
        </div>
    `
};

async function initPortal() {
    try {
        const jobsRes = await fetch(`${API_URL}/jobs`);
        jobData = await jobsRes.json();
    } catch (err) {
        console.warn("Backend jobs not found, using mocks.");
        jobData = [
            { title: "Frontend Lead", company: "Acko", location: "Bangalore (Remote)", type: "Full-time", salary: "35-50 LPA", tags: ["React", "System Design"] },
            { title: "Backend Engineer", company: "Swiggy", location: "Remote (India)", type: "Full-time", salary: "25-45 LPA", tags: ["Go", "Microservices"] },
            { title: "SDE-2", company: "PhonePe", location: "Bangalore", type: "Full-time", salary: "30-55 LPA", tags: ["Java", "Spring Boot"] },
            { title: "Data Scientist", company: "Zomato", location: "Gurgaon", type: "Full-time", salary: "22-40 LPA", tags: ["Python", "ML", "SQL"] },
            { title: "Security Analyst", company: "Razorpay", location: "Remote", type: "Full-time", salary: "18-35 LPA", tags: ["Security", "AWS"] },
            { title: "DevOps Engineer", company: "CureFit", location: "Bangalore", type: "Full-time", salary: "20-38 LPA", tags: ["Kubernetes", "Docker"] },
            { title: "Product Manager", company: "Flipkart", location: "Bangalore", type: "Full-time", salary: "25-45 LPA", tags: ["Product", "Strategy"] },
            { title: "Software Development Engineer", company: "Amazon", location: "Hyderabad (Remote)", type: "Full-time", salary: "30-60 LPA", tags: ["DSA", "Java"] },
            { title: "UI/UX Designer", company: "Myntra", location: "Remote (India)", type: "Contract", salary: "15-25 LPA", tags: ["Figma", "UI"] },
            { title: "Systems Engineer", company: "InMobi", location: "Bangalore", type: "Full-time", salary: "18-32 LPA", tags: ["C++", "Linux"] },
            { title: "QA Automation", company: "Zoho", location: "Chennai", type: "Full-time", salary: "12-22 LPA", tags: ["Selenium", "Java"] },
            { title: "Mobile Developer", company: "Paytm", location: "Noida", type: "Full-time", salary: "20-35 LPA", tags: ["React Native", "iOS"] },
            { title: "Cloud Architect", company: "Google", location: "Remote (India)", type: "Full-time", salary: "40-70 LPA", tags: ["GCP", "Kubernetes", "Architecture"] },
            { title: "Data Engineer", company: "CRED", location: "Bangalore", type: "Full-time", salary: "28-45 LPA", tags: ["Spark", "Kafka", "Python"] },
            { title: "Full Stack Developer", company: "Meesho", location: "Bangalore (Remote)", type: "Full-time", salary: "20-38 LPA", tags: ["React", "Node.js"] },
            { title: "Machine Learning Engineer", company: "Ola", location: "Bangalore", type: "Full-time", salary: "25-50 LPA", tags: ["TensorFlow", "Python"] },
            { title: "Blockchain Developer", company: "Polygon", location: "Remote", type: "Full-time", salary: "35-65 LPA", tags: ["Solidity", "Web3"] },
            { title: "Cybersecurity Expert", company: "Groww", location: "Bangalore", type: "Full-time", salary: "22-40 LPA", tags: ["Penetration Testing", "Network Security"] },
            { title: "Site Reliability Engineer", company: "Zerodha", location: "Remote (India)", type: "Full-time", salary: "25-45 LPA", tags: ["Golang", "AWS", "Docker"] },
            { title: "Game Developer", company: "Dream11", location: "Mumbai", type: "Full-time", salary: "18-35 LPA", tags: ["Unity", "C#"] },
            { title: "Frontend Engineer (Angular)", company: "TCS", location: "Pune", type: "Full-time", salary: "8-15 LPA", tags: ["Angular", "TypeScript"] },
            { title: "iOS Developer", company: "MakeMyTrip", location: "Gurgaon", type: "Full-time", salary: "20-35 LPA", tags: ["Swift", "Objective-C"] },
            { title: "Android Engineer", company: "ShareChat", location: "Bangalore", type: "Full-time", salary: "25-45 LPA", tags: ["Kotlin", "Android SDK"] },
            { title: "Backend Developer", company: "Upstox", location: "Mumbai (Remote)", type: "Full-time", salary: "20-40 LPA", tags: ["Node.js", "MongoDB"] },
            { title: "AI/ML Researcher", company: "Microsoft", location: "Hyderabad", type: "Full-time", salary: "35-65 LPA", tags: ["Deep Learning", "PyTorch"] },
            { title: "Data Analyst", company: "Mu Sigma", location: "Bangalore", type: "Contract", salary: "10-18 LPA", tags: ["SQL", "Tableau", "Excel"] },
            { title: "UI/UX Researcher", company: "Cleartrip", location: "Remote", type: "Full-time", salary: "15-28 LPA", tags: ["User Research", "Prototyping"] },
            { title: "Senior Python Developer", company: "Postman", location: "Bangalore", type: "Full-time", salary: "30-55 LPA", tags: ["Python", "Django", "APIs"] },
            { title: "Network Engineer", company: "Cisco", location: "Bangalore", type: "Full-time", salary: "18-35 LPA", tags: ["Networking", "CCNA"] },
            { title: "Technical Writer", company: "Atlassian", location: "Remote (India)", type: "Full-time", salary: "20-35 LPA", tags: ["Documentation", "API"] }
        ];
    }

    try {
        const companiesRes = await fetch(`${API_URL}/companies`);
        companyData = await companiesRes.json();
    } catch (err) {
        console.warn("Backend companies not found, using expanded mocks.");
        companyData = [
            { name: "Google", pattern: "Online Assessment + 4 Technical Rounds", eligibility: "Any Graduate", syllabus: "Advanced DSA, System Design, Googliness" },
            { name: "Amazon", pattern: "Online Test + 3 Virtual Onsite", eligibility: "BE/B.Tech/MCA", syllabus: "DSA, Leadership Principles, DBMS" },
            { name: "Flipkart", pattern: "Coding Round + 2 Technical + 1 Managerial", eligibility: "60% Aggregate", syllabus: "DSA, LLD, Machine Coding" },
            { name: "Zomato", pattern: "Online Coding + Technical Interview + HR", eligibility: "No Backlogs", syllabus: "Problem Solving, Web Basics, Backend Systems" },
            { name: "PhonePe", pattern: "Machine Coding + 2 Technical + 1 HR", eligibility: "Graduation", syllabus: "Data Structures, High Level Design, SQL" },
            { name: "TCS", pattern: "NQT + Interview", eligibility: "60% Aggregate", syllabus: "Aptitude, Programming Logic, English" },
            { name: "Microsoft", pattern: "Online Assessment + 3 Technical + 1 AA Round", eligibility: "B.Tech/M.Tech 7.0 CGPA", syllabus: "DSA, OS, System Design" },
            { name: "Meta", pattern: "Phone Screen + 4 Onsite Rounds", eligibility: "Degree in CS or related", syllabus: "Advanced DSA, Behavioral, Architecture" },
            { name: "Apple", pattern: "HackerRank + 4-5 Technical Rounds", eligibility: "Strong CS Fundamentals", syllabus: "DSA, Swift/Objective-C, Core OS" },
            { name: "Netflix", pattern: "Take-home + 4 Virtual Interviews", eligibility: "Experienced/Senior roles preferred", syllabus: "System Design, Core Engineering, Culture" },
            { name: "Infosys", pattern: "Online Test + 1 Technical/HR Round", eligibility: "60% or 6.5 CGPA throughout", syllabus: "Aptitude, Reasoning, Basic Programming" },
            { name: "Wipro", pattern: "NLTH Exam + Technical + HR", eligibility: "60% in 10th, 12th, and UG", syllabus: "Aptitude, Logical, Coding (Java/C++)" },
            { name: "HCLTech", pattern: "Aptitude + Technical + HR", eligibility: "65% Aggregate, No active backlogs", syllabus: "Quantitative, C/C++/Java, DBMS" },
            { name: "Cognizant", pattern: "GenC Test + Technical Interview + HR", eligibility: "60% throughout academics", syllabus: "Aptitude, Automata Fix, SQL" },
            { name: "IBM", pattern: "Cognitive Assessment + Coding + Interview", eligibility: "65% Aggregate", syllabus: "Cognitive Games, English, Programming" },
            { name: "Oracle", pattern: "Online Test + 3 Technical Rounds", eligibility: "7.0 CGPA", syllabus: "DSA, SQL, OOP Concepts" },
            { name: "Cisco", pattern: "Online Assessment + 2 Technical + HR", eligibility: "7.0 CGPA", syllabus: "Computer Networks, DSA, OS" },
            { name: "SAP", pattern: "Online Coding + 2 Technical + Managerial", eligibility: "65% Aggregate", syllabus: "DSA, Java/C++, System Design" },
            { name: "Accenture", pattern: "Cognitive & Technical + Coding + Comm Test", eligibility: "65% Aggregate", syllabus: "Reasoning, Pseudocode, English" },
            { name: "Capgemini", pattern: "Game-based Aptitude + English + Technical", eligibility: "60% throughout", syllabus: "Behavioral Games, OOPs, DBMS" }
        ];
    }

    renderJobs();
    renderCompanies();
    renderDSASheet();
    renderAptitudeSheet();
    renderTechnicalSheet();
    renderHRSheet();
    setupSmoothScrolling();
    setupSearch();
    setupPracticeListeners();
    setupNotesListeners();
    setupCompanyListeners();
    setupJobModalListeners();
    setupJobToggleListeners();
    setupJobFilterListeners();
}

let activeFilter = 'all';
let searchQuery = '';

function setupJobFilterListeners() {
    const searchInput = document.getElementById('jobs-search-input');
    const filterBtns = document.querySelectorAll('.filter-btn');

    if (searchInput) {
        searchInput.oninput = (e) => {
            searchQuery = e.target.value.toLowerCase();
            if (isLiveMode && searchQuery.length > 2) {
                // Fetch new results from the Live API if searching for something specific
                fetchLiveJobs(searchQuery);
            } else {
                renderJobs();
            }
        };
    }

    filterBtns.forEach(btn => {
        btn.onclick = () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeFilter = btn.getAttribute('data-filter');
            renderJobs();
        };
    });
}

async function fetchLiveJobs(query = 'india') {
    const loader = document.getElementById('jobs-loading');
    const grid = document.getElementById('jobs-grid');
    const refreshBtn = document.getElementById('refresh-jobs-btn');
    const refreshIcon = document.getElementById('refresh-icon');

    if (!loader || !grid) return;

    // Show loading state
    loader.style.display = 'block';
    grid.style.display = 'none';
    if (refreshIcon) refreshIcon.classList.add('fa-spin');
    if (refreshBtn) refreshBtn.disabled = true;

    try {
        // Minimum loading time for better UX
        const minLoadTime = new Promise(resolve => setTimeout(resolve, 600));

        // Use the query parameter to fetch specific locations (defaults to India)
        const apiFetch = fetch(`https://www.arbeitnow.com/api/job-board-api?search=${encodeURIComponent(query)}`, { cache: 'no-store' });

        const [response] = await Promise.all([apiFetch, minLoadTime]);
        const result = await response.json();

        liveJobs = result.data.map(job => {
            // Simulate an Indian salary package if it's an Indian job or just for demo
            const low = Math.floor(Math.random() * 15) + 5;
            const high = low + Math.floor(Math.random() * 20) + 5;
            
            // Force location to be in India for the demo portal
            let displayLocation = job.location || '';
            if (!displayLocation.toLowerCase().includes('india')) {
                displayLocation = job.remote ? 'Remote, India' : 'India';
            }
            
            return {
                title: job.title,
                company: job.company_name,
                location: displayLocation,
                type: (job.job_types && job.job_types[0]) || 'Full-time',
                salary: `${low} - ${high} LPA`, // Providing simulated packages as requested
                url: job.url,
                isLive: true,
                tags: job.tags || []
            };
        });

        if (isLiveMode) {
            renderJobs(liveJobs);
            renderLiveTrends();
        }
    } catch (error) {
        console.error('Error fetching jobs:', error);
        grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--accent);">
            <i class="fa fa-exclamation-triangle" style="font-size: 3rem; margin-bottom: 1rem;"></i>
            <p>Failed to load live requirements. Please check your connection or try again later.</p>
        </div>`;
    } finally {
        loader.style.display = 'none';
        grid.style.display = 'grid';
        if (refreshIcon) refreshIcon.classList.remove('fa-spin');
        if (refreshBtn) refreshBtn.disabled = false;
    }
}

function setupJobToggleListeners() {
    const staticBtn = document.getElementById('show-static-jobs');
    const liveBtn = document.getElementById('show-live-jobs');
    const refreshBtn = document.getElementById('refresh-jobs-btn');

    if (!staticBtn || !liveBtn) return;

    staticBtn.onclick = () => {
        isLiveMode = false;
        staticBtn.classList.add('active');
        liveBtn.classList.remove('active');
        refreshBtn.style.display = 'none';
        const trendsBox = document.getElementById('tech-trends');
        if (trendsBox) trendsBox.style.display = 'none';
        renderJobs(jobData);
    };

    liveBtn.onclick = () => {
        isLiveMode = true;
        liveBtn.classList.add('active');
        staticBtn.classList.remove('active');
        if (refreshBtn) refreshBtn.style.display = 'block';

        if (liveJobs.length === 0) {
            fetchLiveJobs();
        } else {
            renderJobs(liveJobs);
            const trendsBox = document.getElementById('tech-trends');
            if (trendsBox) trendsBox.style.display = 'block';
        }
    };

    if (refreshBtn) {
        refreshBtn.onclick = fetchLiveJobs;
    }
}

function setupSearch() {
    const searchInput = document.getElementById('hero-search-input');
    const searchBtn = document.getElementById('hero-search-btn');

    if (!searchInput || !searchBtn) return;

    const triggerSearch = () => {
        const query = searchInput.value.toLowerCase().trim();
        if (query) {
            window.location.href = `results.html?q=${encodeURIComponent(query)}`;
        }
    };

    searchBtn.addEventListener('click', triggerSearch);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') triggerSearch();
    });
}

function setupJobModalListeners() {
    const modal = document.getElementById('job-modal');
    const closeBtn = document.getElementById('close-modal');
    const form = document.getElementById('application-form');

    if (!modal || !closeBtn || !form) return;

    closeBtn.onclick = () => {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    };

    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = "none";
            document.body.style.overflow = "auto";
        }
    };

    form.onsubmit = async (e) => {
        e.preventDefault();
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerText;

        submitBtn.innerText = "Submitting...";
        submitBtn.disabled = true;

        const application = {
            user_id: localStorage.getItem('userId') || 0,
            job_title: document.getElementById('modal-job-title').innerText,
            company: document.getElementById('modal-job-company').innerText,
            name: document.getElementById('app-name').value,
            email: document.getElementById('app-email').value,
            phone: document.getElementById('app-phone').value,
            experience: document.getElementById('app-experience').value,
            ctc: document.getElementById('app-ctc').value,
            notice: document.getElementById('app-notice').value,
            portfolio: document.getElementById('app-portfolio').value,
            github: document.getElementById('app-github').value,
            message: document.getElementById('app-message').value
        };

        try {
            const response = await fetch(`${API_URL}/applications`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(application)
            });

            if (response.ok) {
                alert(`Application submitted successfully for ${application.job_title}!`);
                modal.style.display = "none";
                document.body.style.overflow = "auto";
                form.reset();
            } else {
                throw new Error("Failed to submit");
            }
        } catch (err) {
            console.warn("Backend submission failed, triggering demo mode success.");
            alert(`[Demo Mode] Application submitted successfully for ${application.job_title}!`);
            modal.style.display = "none";
            document.body.style.overflow = "auto";
            form.reset();
        } finally {
            submitBtn.innerText = originalText;
            submitBtn.disabled = false;
        }
    };
}

function setupCompanyListeners() {
    // We'll call this inside renderCompanies because buttons are dynamic
}

async function renderCompanyGuide(companyName) {
    let guide;
    try {
        const response = await fetch(`${API_URL}/companies/${companyName}/guide`);
        if (!response.ok) throw new Error("API fallthrough");
        guide = await response.json();
    } catch (err) {
        console.warn(`Guide for ${companyName} not in API, using mock.`);
        // Fallback Mock Guide Data
        guide = {
            overview: `${companyName} is looking for talented engineers who excel in problem solving and system thinking.`,
            stages: [
                { title: "Initial Screening", details: "Review of technical skills and past projects." },
                { title: "Technical Assessments", details: "Focus on DSA, problem solving, and coding efficiency." },
                { title: "Cultural Fit / HR", details: "Assessing alignment with company values and communication." }
            ],
            focusAreas: ["Algorithms & Complexity", "Scalable Systems", "Collaborative Coding"],
            eligibility: "60% or 6.5 CGPA in graduation, no active backlogs.",
            syllabus: "DSA (Trees, Graphs, DP), DBMS, Operating Systems, System Design.",
            timeline: "3 - 6 weeks",
            tips: "Be loud and clear about your thought process. Focus on edge cases in your code."
        };
    }

    document.getElementById('guide-company-name').innerText = `${companyName} Hiring Guide`;
    const content = document.getElementById('guide-content');

    content.innerHTML = `
        <div style="margin-bottom: 2rem;">
            <p style="font-size: 1.1rem; color: var(--text-main); font-weight: 500;">Overview</p>
            <p style="color: var(--text-dim); margin-top: 0.5rem;">${guide.overview}</p>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin-bottom: 2rem;">
            ${guide.stages.map((stage, idx) => `
                <div style="background: rgba(255,255,255,0.03); padding: 1.5rem; border-radius: 16px; border-left: 4px solid var(--primary);">
                    <p style="font-weight: 600; color: var(--text-main); margin-bottom: 0.5rem;">Step ${idx + 1}: ${stage.title}</p>
                    <p style="font-size: 0.9rem; color: var(--text-dim);">${stage.details}</p>
                </div>
            `).join('')}
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 2rem;">
            <div>
                <p style="font-weight: 600; color: var(--primary); margin-bottom: 1rem;"><i class="fa fa-info-circle"></i> Eligibility & Syllabus</p>
                <div style="font-size: 0.9rem; color: var(--text-dim); display: flex; flex-direction: column; gap: 1rem;">
                    <p><strong>Eligibility:</strong> ${guide.eligibility}</p>
                    <p><strong>Syllabus:</strong> ${guide.syllabus}</p>
                </div>
            </div>
            <div>
                <p style="font-weight: 600; color: var(--primary); margin-bottom: 1rem;"><i class="fa fa-crosshairs"></i> Core Focus Areas</p>
                <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.5rem;">
                    ${guide.focusAreas.map(area => `<li style="font-size: 0.9rem; color: var(--text-dim);"><i class="fa fa-check" style="color: var(--primary); margin-right: 8px;"></i>${area}</li>`).join('')}
                </ul>
            </div>
        </div>

        <div style="margin-top: 2rem; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem;">
            <div style="background: rgba(99, 102, 241, 0.05); padding: 1.5rem; border-radius: 16px;">
                <p style="font-weight: 600; color: var(--secondary); margin-bottom: 0.5rem;"><i class="fa fa-lightbulb"></i> Pro Tips</p>
                <p style="font-size: 0.9rem; color: var(--text-dim); line-height: 1.6;">${guide.tips}</p>
            </div>
            <div style="border: 1px dashed var(--glass-border); padding: 1.5rem; border-radius: 16px; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center;">
                <p style="font-weight: 600; color: var(--text-main);"><i class="fa fa-clock"></i> Typical Timeline</p>
                <p style="font-size: 1.2rem; color: var(--primary); font-weight: 700; margin-top: 0.5rem;">${guide.timeline}</p>
            </div>
        </div>
    `;

    document.getElementById('company-guide-section').style.display = 'block';
    // Hide other sections
    document.getElementById('practice-section').style.display = 'none';
    document.getElementById('notes-section').style.display = 'none';

    window.scrollTo({
        top: document.getElementById('company-guide-section').offsetTop - 80,
        behavior: 'smooth'
    });
}

// Ensure close button works
document.addEventListener('DOMContentLoaded', () => {
    const closeBtn = document.getElementById('close-guide');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            document.getElementById('company-guide-section').style.display = 'none';
            window.scrollTo({
                top: document.getElementById('companies').offsetTop - 80,
                behavior: 'smooth'
            });
        });
    }
});

function setupNotesListeners() {
    const buttons = document.querySelectorAll('.notes-btn');
    const notesSection = document.getElementById('notes-section');
    const closeNotesBtn = document.getElementById('close-notes');

    if (!notesSection || !closeNotesBtn) return;

    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const category = e.target.getAttribute('data-category');
            renderStudyMaterial(category);

            const section = document.getElementById('notes-section');
            section.style.display = 'block';

            // Hide practice section if open
            document.getElementById('practice-section').style.display = 'none';

            // Update title
            document.getElementById('notes-category-title').innerText = `${category} Study Material`;

            // Scroll to section
            window.scrollTo({
                top: section.offsetTop - 80,
                behavior: 'smooth'
            });
        });
    });

    document.getElementById('close-notes').addEventListener('click', () => {
        document.getElementById('notes-section').style.display = 'none';
        window.scrollTo({
            top: document.getElementById('prep').offsetTop - 80,
            behavior: 'smooth'
        });
    });
}

function renderStudyMaterial(category) {
    const grid = document.getElementById('notes-content');
    const materials = studyMaterial[category] || [];

    grid.innerHTML = materials.map((item, idx) => `
        <div class="card" style="padding: 1.5rem;">
            <h4 style="color: var(--primary); margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;">
                <i class="fa fa-book-open"></i> ${item.title}
            </h4>
            <p style="font-size: 0.9rem; color: var(--text-dim); margin-bottom: 1rem;">${item.desc}</p>
            <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.5rem;">
                ${item.items.map(subItem => `
                    <li style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.85rem;">
                        <i class="fa fa-check-circle" style="color: var(--primary); font-size: 0.8rem;"></i>
                        ${subItem}
                    </li>
                `).join('')}
            </ul>
            <div style="display: flex; gap: 0.5rem; margin-top: 1.5rem;">
                <button class="btn-primary" onclick="viewDetailedNotes('${category}', ${idx})" style="flex: 1; font-size: 0.75rem; background: var(--primary); border: none;">View Notes</button>
                <button class="btn-primary" onclick="generateNotePDF('${category}', ${idx})" style="flex: 1; font-size: 0.75rem; background: transparent; border: 1px solid var(--primary); box-shadow: none;">Download PDF</button>
            </div>
        </div>
    `).join('');
}

function viewDetailedNotes(category, index) {
    const item = studyMaterial[category][index];
    
    let readerModal = document.getElementById('notes-reader-modal');
    if(!readerModal) {
        readerModal = document.createElement('div');
        readerModal.id = 'notes-reader-modal';
        readerModal.style.cssText = "display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: var(--bg-dark); z-index: 2000; overflow-y: auto; padding-top: 80px;";
        document.body.appendChild(readerModal);
    }
    
    const detailedContent = detailedNotesDB[item.title] || `<p style="color: var(--text-dim); text-align: center; margin-top: 3rem; font-size: 1.1rem;">Detailed notes for <strong>${item.title}</strong> are being compiled and will be available soon.</p>`;
    
    readerModal.innerHTML = `
        <div style="padding: 0 2rem; margin-bottom: 1.5rem;">
            <button onclick="document.getElementById('notes-reader-modal').style.display='none'" style="background: transparent; border: none; color: var(--text-dim); font-size: 1.1rem; font-weight: 500; cursor: pointer; display: flex; align-items: center; gap: 0.5rem; transition: 0.2s;" onmouseover="this.style.color='var(--text-main)'; this.style.transform='translateX(-5px)';" onmouseout="this.style.color='var(--text-dim)'; this.style.transform='translateX(0)';">
                <i class="fa fa-arrow-left"></i> Go Back
            </button>
        </div>
        <div class="section-title" style="padding: 0 2rem;">
            <h2>${item.title} - Complete Study Guide</h2>
            <div class="divider"></div>
        </div>
        <div class="card" style="padding: 3rem; margin: 0 2rem 4rem 2rem; box-shadow: 0 20px 40px rgba(0,0,0,0.4);">
            <p style="color: var(--text-dim); margin-bottom: 2rem; font-size: 1.1rem; border-left: 4px solid var(--primary); padding-left: 1rem;">${item.desc}</p>
            ${detailedContent}
        </div>
    `;
    
    readerModal.style.display = 'block';
}

function generateNotePDF(category, index) {
    const item = studyMaterial[category][index];
    const { title, desc, items } = item;
    const detailedContent = detailedNotesDB[title];

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // PDF Header
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(99, 102, 241); // Primary color
    doc.text("Kodnest Job Portal PreparationHub", 20, 20);

    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text(`Complete Study Guide: ${title}`, 20, 32);

    let contentToPrint = desc + "\n\n";

    if (detailedContent) {
        // Safely parse HTML into structured plain text
        let rawHtml = detailedContent;
        rawHtml = rawHtml.replace(/<h3[^>]*>/gi, '\n\n--- ');
        rawHtml = rawHtml.replace(/<\/h3>/gi, ' ---\n');
        rawHtml = rawHtml.replace(/<p[^>]*>/gi, '\n');
        rawHtml = rawHtml.replace(/<\/p>/gi, '\n');
        rawHtml = rawHtml.replace(/<br[^>]*>/gi, '\n');
        rawHtml = rawHtml.replace(/<li[^>]*>/gi, '\n• ');

        // Strip remaining inline tags safely
        const tempDiv = document.createElement("div");
        tempDiv.innerHTML = rawHtml;
        let cleanText = tempDiv.textContent || tempDiv.innerText || "";

        // Remove excessive empty lines
        cleanText = cleanText.replace(/\n{3,}/g, '\n\n');

        contentToPrint += cleanText.trim();
    } else {
        contentToPrint += "Topics to cover:\n\n";
        items.forEach((subItem, i) => {
            contentToPrint += `${i + 1}. ${subItem}\n`;
        });
    }

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(40, 40, 40);

    // Auto-wrap text
    const splitText = doc.splitTextToSize(contentToPrint, 170);

    let yPos = 45;
    for (let i = 0; i < splitText.length; i++) {
        if (yPos > 280) {
            doc.addPage();
            yPos = 20; // reset y position for new page
        }
        doc.text(splitText[i], 20, yPos);
        yPos += 7; // line height
    }

    doc.setFontSize(10);
    doc.setTextColor(150, 150, 150);
    if (yPos > 270) {
        doc.addPage();
        yPos = 20;
    }
    doc.text("Success starts with consistent practice. Happy Learning!", 20, yPos + 15);

    // Save PDF
    doc.save(`${title.replace(/\s+/g, '_')}_Detailed_Notes.pdf`);
}

function setupPracticeListeners() {
    const buttons = document.querySelectorAll('.practice-btn');
    const practiceSection = document.getElementById('practice-section');
    const closePracticeBtn = document.getElementById('close-practice');

    if (!practiceSection || !closePracticeBtn) return;

    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const category = e.target.getAttribute('data-category');

            if (category === 'DSA') {
                window.scrollTo({
                    top: document.getElementById('dsa').offsetTop - 80,
                    behavior: 'smooth'
                });
                return;
            }

            if (category === 'Aptitude') {
                window.scrollTo({
                    top: document.getElementById('aptitude-roadmap').offsetTop - 80,
                    behavior: 'smooth'
                });
                return;
            }

            if (category === 'Technical') {
                window.scrollTo({
                    top: document.getElementById('technical-roadmap').offsetTop - 80,
                    behavior: 'smooth'
                });
                return;
            }

            if (category === 'HR') {
                window.scrollTo({
                    top: document.getElementById('hr-roadmap').offsetTop - 80,
                    behavior: 'smooth'
                });
                return;
            }

            renderPracticeProblems(category);

            const section = document.getElementById('practice-section');
            section.style.display = 'block';

            // Hide notes section if open
            document.getElementById('notes-section').style.display = 'none';

            // Update title
            document.getElementById('practice-category-title').innerText = `${category} Practice Arena`;

            // Scroll to section
            window.scrollTo({
                top: section.offsetTop - 80,
                behavior: 'smooth'
            });
        });
    });

    document.getElementById('close-practice').addEventListener('click', () => {
        document.getElementById('practice-section').style.display = 'none';
        window.scrollTo({
            top: document.getElementById('prep').offsetTop - 80,
            behavior: 'smooth'
        });
    });
}

let currentPracticePage = 1;
const problemsPerPage = 10;

function renderPracticeProblems(category, page = 1) {
    const tbody = document.getElementById('practice-body');
    const pagination = document.getElementById('practice-pagination');
    const problems = practiceData[category] || [];

    currentPracticePage = page;
    const startIndex = (page - 1) * problemsPerPage;
    const endIndex = startIndex + problemsPerPage;
    const paginatedProblems = problems.slice(startIndex, endIndex);

    tbody.innerHTML = paginatedProblems.map((item, index) => {
        const absoluteIndex = startIndex + index;
        const problemText = item.problem || item.title;
        const difficultyColor = item.difficulty === 'Easy' ? '#10b981' : (item.difficulty === 'Medium' ? '#f59e0b' : '#ef4444');
        return `
        <tr>
            <td><input type="checkbox" class="status-check" id="practice-${category}-${absoluteIndex}"></td>
            <td><span style="background: rgba(99, 102, 241, 0.1); color: var(--primary); padding: 4px 10px; border-radius: 4px; font-size: 0.8rem;">${item.topic}</span></td>
            <td>${problemText}</td>
            <td style="color: ${difficultyColor}">${item.difficulty}</td>
            <td><a href="${item.link || '#'}" ${item.link && item.link !== '#' ? '' : 'onclick="alert(\'Detailed solution coming soon!\'); return false;"'} target="_blank" style="color: var(--primary); text-decoration: none;"><i class="fa fa-external-link"></i> Solve</a></td>
        </tr>
    `;
    }).join('');

    // Render Pagination
    const totalPages = Math.ceil(problems.length / problemsPerPage);
    if (totalPages > 1) {
        pagination.innerHTML = `
            <button class="page-btn" ${page === 1 ? 'disabled' : ''} onclick="renderPracticeProblems('${category}', ${page - 1})"><i class="fa fa-chevron-left"></i> Prev</button>
            <span class="page-info">Page ${page} of ${totalPages}</span>
            <button class="page-btn" ${page === totalPages ? 'disabled' : ''} onclick="renderPracticeProblems('${category}', ${page + 1})">Next <i class="fa fa-chevron-right"></i></button>
        `;
    } else {
        pagination.innerHTML = '';
    }

    // Load saved status
    paginatedProblems.forEach((_, index) => {
        const absoluteIndex = startIndex + index;
        const checkbox = document.getElementById(`practice-${category}-${absoluteIndex}`);
        const key = `practice-${category}-${absoluteIndex}`;
        const saved = localStorage.getItem(key);
        if (saved === 'true') checkbox.checked = true;

        checkbox.addEventListener('change', (e) => {
            localStorage.setItem(key, e.target.checked);
        });
    });
}

function showMasteryModal(title, problemText, solutionText, initialTab = 'problem') {
    let modal = document.getElementById('mastery-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'mastery-modal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content" style="max-width: 800px;">
                <div class="modal-header">
                    <div>
                        <h2 id="mastery-modal-title">Problem Details</h2>
                        <p style="color: var(--text-dim); font-size: 0.9rem; margin-top: 5px;">PrepHub Concept Mastery</p>
                    </div>
                    <button id="close-mastery-modal" class="close-btn"><i class="fa fa-times"></i></button>
                </div>
                
                <div class="tab-container" style="margin-top: 1.5rem;">
                    <div class="tab-header" style="border-bottom: 1px solid var(--glass-border); margin-bottom: 0;">
                        <button class="tab-btn active" data-tab="mastery-problem" style="padding: 1rem 2rem; border-radius: 0;">Problem</button>
                        <button class="tab-btn" data-tab="mastery-solution" style="padding: 1rem 2rem; border-radius: 0;">Solution</button>
                    </div>
                    
                    <div id="mastery-problem" class="tab-content active" style="padding: 2rem 0; animation: fadeIn 0.3s ease;">
                        <!-- Problem content -->
                    </div>
                    
                    <div id="mastery-solution" class="tab-content" style="padding: 2rem 0; animation: fadeIn 0.3s ease;">
                        <!-- Solution content -->
                    </div>
                </div>

                <div style="margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px solid var(--glass-border); display: flex; justify-content: flex-end;">
                    <button class="btn-primary" onclick="document.getElementById('mastery-modal').style.display='none'">Close Dashboard</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        // Tab logic
        const tabs = modal.querySelectorAll('.tab-btn');
        const contents = modal.querySelectorAll('.tab-content');
        tabs.forEach(tab => {
            tab.onclick = () => {
                tabs.forEach(t => t.classList.remove('active'));
                contents.forEach(c => c.classList.remove('active'));
                tab.classList.add('active');
                modal.querySelector(`#${tab.dataset.tab}`).classList.add('active');
            };
        });

        document.getElementById('close-mastery-modal').onclick = () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        };

        window.onclick = (event) => {
            if (event.target == modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        };
    }

    document.getElementById('mastery-modal-title').innerText = title;

    // Set content
    const problemDiv = document.getElementById('mastery-problem');
    const solutionDiv = document.getElementById('mastery-solution');

    problemDiv.innerHTML = problemText || `
        <div style="padding: 1.5rem; background: rgba(255,255,255,0.02); border-radius: 12px; border: 1px solid var(--glass-border);">
            <p style="font-weight: 600; color: var(--primary); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                <i class="fa fa-question-circle"></i> Problem Description
            </p>
            <p style="font-size: 1.1rem; line-height: 1.6;">${title}</p>
        </div>
    `;

    solutionDiv.innerHTML = solutionText || `
        <div style="text-align: center; padding: 3rem; background: rgba(255,255,255,0.02); border-radius: 12px; border: 1px dashed var(--glass-border);">
            <i class="fa fa-hourglass-half" style="font-size: 3rem; color: var(--primary); margin-bottom: 1.5rem; opacity: 0.5;"></i>
            <h4 style="margin-bottom: 0.5rem;">Working on it!</h4>
            <p style="color: var(--text-dim);">The detailed step-by-step solution and conceptual breakdown for this topic are currently being finalized by our experts.</p>
        </div>
    `;

    // Switch to initial tab
    const initialTabBtn = modal.querySelector(`.tab-btn[data-tab="mastery-${initialTab}"]`);
    if (initialTabBtn) initialTabBtn.click();

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function openMasteryModal(category, id, initialTab) {
    const db = window.problemsDB[category.toLowerCase()];
    if (!db) return;

    const problem = db.find(p => p.id === id);
    if (!problem) return;

    showMasteryModal(
        problem.title,
        problem.problemText,
        problem.solutionText,
        initialTab
    );
}

function renderJobs(data) {
    const grid = document.getElementById('jobs-grid');
    if (!grid) return;

    let jobsToRender = data || (isLiveMode ? liveJobs : jobData);

    // Apply Active Category/Type Filter
    if (activeFilter !== 'all') {
        jobsToRender = jobsToRender.filter(job =>
            (job.type && job.type.toLowerCase().includes(activeFilter.toLowerCase())) ||
            (job.location && job.location.toLowerCase().includes(activeFilter.toLowerCase()))
        );
    }

    if (searchQuery) {
        jobsToRender = jobsToRender.filter(job =>
            job.title.toLowerCase().includes(searchQuery) ||
            job.company.toLowerCase().includes(searchQuery) ||
            (job.location && job.location.toLowerCase().includes(searchQuery)) ||
            (job.tags && job.tags.some(t => t.toLowerCase().includes(searchQuery)))
        );
    }

    if (jobsToRender.length === 0) {
        grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-dim);">
            <i class="fa fa-search" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.2;"></i>
            <p>No jobs found matching your filters. Try different keywords.</p>
        </div>`;
        return;
    }

    grid.innerHTML = (jobsToRender || []).map(job => `
        <div class="card job-card-anim">
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                <span style="color: var(--primary); font-size: 0.8rem; font-weight: 600; background: rgba(99, 102, 241, 0.05); padding: 2px 8px; border-radius: 4px;">${job.type}</span>
                ${job.isLive ? '<span class="live-badge">Live</span>' : ''}
            </div>
            <h3 style="margin-top: 1rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 1.1rem;" title="${job.title}">${job.title}</h3>
            <p style="color: var(--text-dim); font-size: 0.9rem; margin-top: 0.2rem;"><i class="fa fa-building"></i> ${job.company} &bull; ${job.location}</p>
            ${job.tags ? `
                <div style="display: flex; gap: 0.4rem; flex-wrap: wrap; margin-top: 1rem; min-height: 50px; align-content: flex-start;">
                    ${job.tags.slice(0, 4).map(tag => `<span style="background: rgba(255,255,255,0.03); border: 1px solid var(--glass-border); padding: 2px 10px; border-radius: 50px; font-size: 0.7rem; color: var(--text-dim);">${tag}</span>`).join('')}
                </div>
            ` : ''}
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1.5rem; border-top: 1px solid var(--glass-border); padding-top: 1rem;">
                <p style="font-weight: 600; color: var(--primary); font-size: 0.9rem;">${job.salary}</p>
                <div style="display: flex; gap: 0.5rem;">
                    <button class="btn-primary apply-btn" data-job="${job.title}" data-company="${job.company}" style="padding: 0.5rem 1rem; font-size: 0.8rem;">Apply</button>
                    ${job.url ? `<a href="${job.url}" target="_blank" class="btn-primary" style="background: transparent; border: 1px solid var(--glass-border); box-shadow: none; padding: 0.5rem 0.8rem; font-size: 0.8rem;"><i class="fa fa-external-link"></i></a>` : ''}
                </div>
            </div>
        </div>
    `).join('');

    // Re-attach listeners for dynamically rendered cards
    document.querySelectorAll('.apply-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const jobTitle = e.target.getAttribute('data-job');
            const company = e.target.getAttribute('data-company');
            document.getElementById('modal-job-title').innerText = `Apply for ${jobTitle}`;
            document.getElementById('modal-job-company').innerText = company;
            const modal = document.getElementById('job-modal');
            modal.style.display = "flex";
            document.body.style.overflow = "hidden";
        });
    });
}

function renderLiveTrends() {
    const trendsBox = document.getElementById('tech-trends');
    const tagsGrid = document.getElementById('trends-tags');
    const summary = document.getElementById('trends-summary');

    if (!trendsBox || liveJobs.length === 0) return;

    const tagCount = {};
    liveJobs.forEach(job => {
        if (job.tags) {
            job.tags.forEach(tag => {
                tagCount[tag] = (tagCount[tag] || 0) + 1;
            });
        }
    });

    const sortedTags = Object.entries(tagCount).sort((a, b) => b[1] - a[1]).slice(0, 6);

    summary.innerText = `Market demand is currently high for these skills among ${liveJobs.length} live openings:`;
    tagsGrid.innerHTML = sortedTags.map(([tag, count]) => `
        <span style="background: rgba(99, 102, 241, 0.1); color: var(--primary); padding: 4px 12px; border-radius: 50px; font-size: 0.75rem; font-weight: 600;">
            ${tag} <span style="opacity: 0.5; margin-left: 4px;">${count}</span>
        </span>
    `).join('');

    trendsBox.style.display = 'block';
}

function renderCompanies(data = companyData) {
    const grid = document.getElementById('company-grid');
    if (!grid) return;
    if (data.length === 0) {
        grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-dim);">
            <i class="fa fa-building" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.2;"></i>
            <p>No companies found matching your search.</p>
        </div>`;
        return;
    }
    grid.innerHTML = data.map(comp => `
        <div class="card">
            <div class="icon-box"><i class="fa fa-university"></i></div>
            <h3>${comp.name} Hiring Process</h3>
            <div style="font-size: 0.9rem; color: var(--text-dim); margin-top: 1rem;">
                <p><strong>Pattern:</strong> ${comp.pattern}</p>
                <p style="margin-top: 0.5rem;"><strong>Eligibility:</strong> ${comp.eligibility}</p>
                <p style="margin-top: 0.5rem;"><strong>Syllabus:</strong> ${comp.syllabus}</p>
            </div>
            <button class="btn-primary guide-trigger" data-company="${comp.name}" style="margin-top: 1.5rem; background: transparent; border: 1px solid var(--primary); box-shadow: none;">View Detail Guide</button>
        </div>
    `).join('');

    // Attach listeners after rendering
    document.querySelectorAll('.guide-trigger').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const company = e.target.getAttribute('data-company');
            renderCompanyGuide(company);
        });
    });
}

function renderDSASheet() {
    const grid = document.getElementById('dsa-topics-grid');
    if (!grid) return;
    const problems = window.problemsDB.dsa;

    // Group by topic
    const topics = {};
    problems.forEach(p => {
        if (!topics[p.topic]) topics[p.topic] = [];
        topics[p.topic].push(p);
    });

    grid.innerHTML = Object.keys(topics).map(topicName => {
        const topicProblems = topics[topicName];
        const completed = topicProblems.filter(p => localStorage.getItem(`dsa-tracker-${p.id}`) === 'true').length;
        const progress = (completed / topicProblems.length) * 100;

        return `
            <div class="card dsa-topic-card" onclick="renderDSATopicSheet('${topicName}')" style="cursor: pointer; position: relative; overflow: hidden;">
                <div class="icon-box"><i class="fa fa-folder-open"></i></div>
                <h3>${topicName}</h3>
                <p style="color: var(--text-dim); font-size: 0.9rem; margin-bottom: 1rem;">${topicProblems.length} Problems &bull; ${completed} Solved</p>
                <div style="width: 100%; height: 6px; background: rgba(255,255,255,0.05); border-radius: 3px; margin: 10px 0;">
                    <div style="width: ${progress}%; height: 100%; background: var(--primary); border-radius: 3px; transition: width 0.5s ease;"></div>
                </div>
                <button class="btn-primary" style="margin-top: 1rem; width: 100%; background: transparent; border: 1px solid var(--primary); box-shadow: none; font-size: 0.8rem;">Open Tracker</button>
            </div>
        `;
    }).join('');
}

function renderDSATopicSheet(topicName) {
    const section = document.getElementById('dsa-topic-section');
    const title = document.getElementById('dsa-topic-title');
    const tbody = document.getElementById('dsa-topic-body');
    const problems = window.problemsDB.dsa.filter(p => p.topic === topicName);

    title.innerText = `${topicName} Roadmap`;
    section.style.display = 'block';

    tbody.innerHTML = problems.map(p => {
        const difficultyColor = p.difficulty === 'Easy' ? '#10b981' : (p.difficulty === 'Medium' ? '#f59e0b' : '#ef4444');
        const isChecked = localStorage.getItem(`dsa-tracker-${p.id}`) === 'true' ? 'checked' : '';

        return `
            <tr>
                <td><input type="checkbox" class="status-check" ${isChecked} onchange="toggleDSATracker(${p.id}, this, '${topicName}')"></td>
                <td>${p.title}</td>
                <td style="color: ${difficultyColor}">${p.difficulty}</td>
                <td>
                    <div style="display: flex; gap: 0.5rem;">
                        <a href="${p.link || '#'}#problem" target="_blank" class="btn-primary" style="padding: 0.4rem 0.8rem; font-size: 0.75rem;"><i class="fa fa-code"></i> Prob</a>
                        ${p.leetcode ? `<a href="${p.leetcode}" target="_blank" class="btn-primary leetcode-btn" style="padding: 0.4rem 0.8rem; font-size: 0.75rem;"><i class="fa fa-external-link"></i> LeetCode</a>` : ''}
                        <a href="compiler.html" target="_blank" class="btn-primary" style="padding: 0.4rem 0.8rem; font-size: 0.75rem; background: #6366f1; border: none; box-shadow: none;"><i class="fa fa-terminal"></i> Compiler</a>
                        <a href="${p.link || '#'}#solution" target="_blank" class="btn-primary" style="padding: 0.4rem 0.8rem; font-size: 0.75rem; background: transparent; border: 1px solid var(--primary); box-shadow: none;"><i class="fa fa-lightbulb"></i> Sol</a>
                    </div>
                </td>
            </tr>
        `;
    }).join('');

    window.scrollTo({
        top: section.offsetTop - 80,
        behavior: 'smooth'
    });

    // Close listener
    document.getElementById('close-dsa-topic').onclick = () => {
        section.style.display = 'none';
        window.scrollTo({
            top: document.getElementById('dsa').offsetTop - 80,
            behavior: 'smooth'
        });
    };
}

function toggleDSATracker(id, checkbox, topicName) {
    localStorage.setItem(`dsa-tracker-${id}`, checkbox.checked);
    syncProgress(`dsa-tracker-${id}`, checkbox.checked);
    renderDSASheet(); // Refresh main grid counts/progress
}

function renderAptitudeSheet() {
    const grid = document.getElementById('aptitude-topics-grid');
    if (!grid) return;
    const problems = window.problemsDB.aptitude;

    // Group by topic
    const topics = {};
    problems.forEach(p => {
        if (!topics[p.topic]) topics[p.topic] = [];
        topics[p.topic].push(p);
    });

    grid.innerHTML = Object.keys(topics).map(topicName => {
        const topicProblems = topics[topicName];
        const completed = topicProblems.filter(p => localStorage.getItem(`apt-tracker-${p.id}`) === 'true').length;
        const progress = (completed / topicProblems.length) * 100;

        return `
            <div class="card dsa-topic-card" onclick="renderAptitudeTopicSheet('${topicName}')" style="cursor: pointer; position: relative; overflow: hidden;">
                <div class="icon-box" style="background: rgba(16, 185, 129, 0.1); color: #10b981;"><i class="fa fa-calculator"></i></div>
                <h3>${topicName}</h3>
                <p style="color: var(--text-dim); font-size: 0.9rem; margin-bottom: 1rem;">${topicProblems.length} Problems &bull; ${completed} Solved</p>
                <div style="width: 100%; height: 6px; background: rgba(255,255,255,0.05); border-radius: 3px; margin: 10px 0;">
                    <div style="width: ${progress}%; height: 100%; background: #10b981; border-radius: 3px; transition: width 0.5s ease;"></div>
                </div>
                <button class="btn-primary" style="margin-top: 1rem; width: 100%; background: transparent; border: 1px solid #10b981; color: #10b981; box-shadow: none; font-size: 0.8rem;">Open Roadmap</button>
            </div>
        `;
    }).join('');
}

function renderAptitudeTopicSheet(topicName) {
    const section = document.getElementById('aptitude-topic-section');
    const title = document.getElementById('aptitude-topic-title');
    const tbody = document.getElementById('aptitude-topic-body');
    const problems = window.problemsDB.aptitude.filter(p => p.topic === topicName);

    title.innerText = `${topicName} Roadmap`;
    section.style.display = 'block';

    tbody.innerHTML = problems.map(p => {
        const difficultyColor = p.difficulty === 'Easy' ? '#10b981' : (p.difficulty === 'Medium' ? '#f59e0b' : '#ef4444');
        const isChecked = localStorage.getItem(`apt-tracker-${p.id}`) === 'true' ? 'checked' : '';
        const escapedTitle = p.title.replace(/'/g, "\\'");

        return `
            <tr>
                <td><input type="checkbox" class="status-check" ${isChecked} onchange="toggleAptTracker(${p.id}, this, '${topicName}')"></td>
                <td>${p.title}</td>
                <td style="color: ${difficultyColor}">${p.difficulty}</td>
                <td>
                    <div style="display: flex; gap: 0.5rem;">
                        <button onclick="openMasteryModal('aptitude', ${p.id}, 'problem')" class="btn-primary" style="padding: 0.4rem 0.8rem; font-size: 0.75rem;"><i class="fa fa-question-circle"></i> Prob</button>
                        <button onclick="openMasteryModal('aptitude', ${p.id}, 'solution')" class="btn-primary" style="padding: 0.4rem 0.8rem; font-size: 0.75rem; background: transparent; border: 1px solid var(--primary); box-shadow: none;"><i class="fa fa-lightbulb"></i> Sol</button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');

    window.scrollTo({
        top: section.offsetTop - 80,
        behavior: 'smooth'
    });

    // Close listener
    document.getElementById('close-aptitude-topic').onclick = () => {
        section.style.display = 'none';
        window.scrollTo({
            top: document.getElementById('aptitude-grid').offsetTop - 80,
            behavior: 'smooth'
        });
    };
}

function toggleAptTracker(id, checkbox, topicName) {
    localStorage.setItem(`apt-tracker-${id}`, checkbox.checked);
    syncProgress(`apt-tracker-${id}`, checkbox.checked);
    renderAptitudeSheet(); // Refresh main grid counts/progress
}

function renderTechnicalSheet() {
    const grid = document.getElementById('technical-topics-grid');
    if (!grid) return;
    const problems = window.problemsDB.technical;

    // Group by topic
    const topics = {};
    problems.forEach(p => {
        if (!topics[p.topic]) topics[p.topic] = [];
        topics[p.topic].push(p);
    });

    grid.innerHTML = Object.keys(topics).map(topicName => {
        const topicProblems = topics[topicName];
        const completed = topicProblems.filter(p => localStorage.getItem(`tech-tracker-${p.id}`) === 'true').length;
        const progress = (completed / topicProblems.length) * 100;

        return `
            <div class="card dsa-topic-card" onclick="renderTechnicalTopicSheet('${topicName}')" style="cursor: pointer; position: relative; overflow: hidden;">
                <div class="icon-box" style="background: rgba(99, 102, 241, 0.1); color: var(--primary);"><i class="fa fa-microchip"></i></div>
                <h3>${topicName}</h3>
                <p style="color: var(--text-dim); font-size: 0.9rem; margin-bottom: 1rem;">${topicProblems.length} Topics &bull; ${completed} Mastered</p>
                <div style="width: 100%; height: 6px; background: rgba(255,255,255,0.05); border-radius: 3px; margin: 10px 0;">
                    <div style="width: ${progress}%; height: 100%; background: var(--primary); border-radius: 3px; transition: width 0.5s ease;"></div>
                </div>
                <button class="btn-primary" style="margin-top: 1rem; width: 100%; background: transparent; border: 1px solid var(--primary); color: var(--primary); box-shadow: none; font-size: 0.8rem;">Explore Roadmap</button>
            </div>
        `;
    }).join('');
}

function renderTechnicalTopicSheet(topicName) {
    const section = document.getElementById('technical-topic-section');
    const title = document.getElementById('technical-topic-title');
    const tbody = document.getElementById('technical-topic-body');
    const problems = window.problemsDB.technical.filter(p => p.topic === topicName);

    title.innerText = `${topicName} Concepts`;
    section.style.display = 'block';

    tbody.innerHTML = problems.map(p => {
        const difficultyColor = p.difficulty === 'Easy' ? '#10b981' : (p.difficulty === 'Medium' ? '#f59e0b' : '#ef4444');
        const isChecked = localStorage.getItem(`tech-tracker-${p.id}`) === 'true' ? 'checked' : '';
        const escapedTitle = p.title.replace(/'/g, "\\'");

        return `
            <tr>
                <td><input type="checkbox" class="status-check" ${isChecked} onchange="toggleTechnicalTracker(${p.id}, this, '${topicName}')"></td>
                <td>${p.title}</td>
                <td style="color: ${difficultyColor}">${p.difficulty}</td>
                <td>
                    <div style="display: flex; gap: 0.5rem;">
                        <button onclick="openMasteryModal('technical', ${p.id}, 'problem')" class="btn-primary" style="padding: 0.4rem 0.8rem; font-size: 0.75rem;"><i class="fa fa-book"></i> Notes</button>
                        <a href="compiler.html" target="_blank" class="btn-primary" style="padding: 0.4rem 0.8rem; font-size: 0.75rem; background: #6366f1; border: none; box-shadow: none;"><i class="fa fa-terminal"></i> Compiler</a>
                        <button onclick="openMasteryModal('technical', ${p.id}, 'solution')" class="btn-primary" style="padding: 0.4rem 0.8rem; font-size: 0.75rem; background: transparent; border: 1px solid var(--primary); box-shadow: none;"><i class="fa fa-lightbulb"></i> Sol</button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');

    window.scrollTo({
        top: section.offsetTop - 80,
        behavior: 'smooth'
    });

    // Close listener
    document.getElementById('close-technical-topic').onclick = () => {
        section.style.display = 'none';
        window.scrollTo({
            top: document.getElementById('technical-grid').offsetTop - 80,
            behavior: 'smooth'
        });
    };
}

function toggleTechnicalTracker(id, checkbox, topicName) {
    localStorage.setItem(`tech-tracker-${id}`, checkbox.checked);
    syncProgress(`tech-tracker-${id}`, checkbox.checked);
    renderTechnicalSheet();
}

function renderHRSheet() {
    const grid = document.getElementById('hr-topics-grid');
    if (!grid) return;
    const problems = window.problemsDB.hr;

    // Group by topic
    const topics = {};
    problems.forEach(p => {
        if (!topics[p.topic]) topics[p.topic] = [];
        topics[p.topic].push(p);
    });

    grid.innerHTML = Object.keys(topics).map(topicName => {
        const topicProblems = topics[topicName];
        const completed = topicProblems.filter(p => localStorage.getItem(`hr-tracker-${p.id}`) === 'true').length;
        const progress = (completed / topicProblems.length) * 100;

        return `
            <div class="card dsa-topic-card" onclick="renderHRTopicSheet('${topicName}')" style="cursor: pointer; position: relative; overflow: hidden;">
                <div class="icon-box" style="background: rgba(239, 68, 68, 0.1); color: #ef4444;"><i class="fa fa-comments"></i></div>
                <h3>${topicName} Prep</h3>
                <p style="color: var(--text-dim); font-size: 0.9rem; margin-bottom: 1rem;">${topicProblems.length} Questions &bull; ${completed} Ready</p>
                <div style="width: 100%; height: 6px; background: rgba(255,255,255,0.05); border-radius: 3px; margin: 10px 0;">
                    <div style="width: ${progress}%; height: 100%; background: #ef4444; border-radius: 3px; transition: width 0.5s ease;"></div>
                </div>
                <button class="btn-primary" style="margin-top: 1rem; width: 100%; background: transparent; border: 1px solid #ef4444; color: #ef4444; box-shadow: none; font-size: 0.8rem;">Open Tracker</button>
            </div>
        `;
    }).join('');
}

function renderHRTopicSheet(topicName) {
    const section = document.getElementById('hr-topic-section');
    const title = document.getElementById('hr-topic-title');
    const tbody = document.getElementById('hr-topic-body');
    const problems = window.problemsDB.hr.filter(p => p.topic === topicName);

    title.innerText = `${topicName} Interview Roadmap`;
    section.style.display = 'block';

    tbody.innerHTML = problems.map(p => {
        const difficultyColor = p.difficulty === 'Easy' ? '#10b981' : (p.difficulty === 'Medium' ? '#f59e0b' : '#ef4444');
        const isChecked = localStorage.getItem(`hr-tracker-${p.id}`) === 'true' ? 'checked' : '';
        const escapedTitle = p.title.replace(/'/g, "\\'");

        return `
            <tr>
                <td><input type="checkbox" class="status-check" ${isChecked} onchange="toggleHRTracker(${p.id}, this, '${topicName}')"></td>
                <td>${p.title}</td>
                <td style="color: ${difficultyColor}">${p.difficulty}</td>
                <td>
                    <div style="display: flex; gap: 0.5rem;">
                        <button onclick="openMasteryModal('hr', ${p.id}, 'problem')" class="btn-primary" style="padding: 0.4rem 0.8rem; font-size: 0.75rem;"><i class="fa fa-microphone"></i> Ques</button>
                        <button onclick="openMasteryModal('hr', ${p.id}, 'solution')" class="btn-primary" style="padding: 0.4rem 0.8rem; font-size: 0.75rem; background: transparent; border: 1px solid var(--primary); box-shadow: none;"><i class="fa fa-lightbulb"></i> Tips</button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');

    window.scrollTo({
        top: section.offsetTop - 80,
        behavior: 'smooth'
    });

    // Close listener
    document.getElementById('close-hr-topic').onclick = () => {
        section.style.display = 'none';
        window.scrollTo({
            top: document.getElementById('hr-grid').offsetTop - 80,
            behavior: 'smooth'
        });
    };
}

function toggleHRTracker(id, checkbox, topicName) {
    localStorage.setItem(`hr-tracker-${id}`, checkbox.checked);
    syncProgress(`hr-tracker-${id}`, checkbox.checked);
    renderHRSheet();
}

function setupSmoothScrolling() {
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href) return;

            // Case 1: Pure hash links (e.g., "#jobs")
            if (href.startsWith('#')) {
                const targetElement = document.getElementById(href.substring(1));
                if (targetElement) {
                    e.preventDefault();
                    performSmoothScroll(targetElement, this);
                }
            } 
            // Case 2: Hashed links with page prefix (e.g., "index.html#jobs")
            else if (href.includes('#')) {
                const [page, hash] = href.split('#');
                const currentPage = window.location.pathname.split('/').pop() || 'index.html';
                
                if (page === currentPage || page === 'index.html' || page === '') {
                    const targetElement = document.getElementById(hash);
                    if (targetElement) {
                        e.preventDefault();
                        performSmoothScroll(targetElement, this);
                    }
                }
            }
            // Case 3: Standard page links (e.g., "aptitude.html")
            // No preventDefault() here, allowing the browser to navigate naturally.
        });
    });
}

function performSmoothScroll(element, anchor) {
    // Update active state in UI
    document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
    anchor.classList.add('active');

    // Smooth scroll to target
    window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
    });
}

// Initial Call
document.addEventListener('DOMContentLoaded', () => {
    initPortal();
    initTheme();
    
    // Application Form Submission Handler
    const appForm = document.getElementById('application-form');
    if (appForm) {
        appForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const resumeInput = document.getElementById('app-resume');
            const fileName = (resumeInput && resumeInput.files[0]) ? resumeInput.files[0].name : 'No file selected';
            alert(`Application Submitted Successfully!\nResume Uploaded: ${fileName}\n\nWe will review your application and get back to you soon.`);
            
            // Close modal and reset form
            const modal = document.getElementById('job-modal');
            if (modal) modal.style.display = 'none';
            document.body.style.overflow = 'auto';
            appForm.reset();
        });
    }
});

function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.documentElement;
    const icon = themeToggle.querySelector('i');

    const savedTheme = localStorage.getItem('theme') || 'dark';
    body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme, icon);

    themeToggle.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme, icon);
    });
}

function updateThemeIcon(theme, icon) {
    if (theme === 'light') {
        icon.classList.replace('fa-moon', 'fa-sun');
    } else {
        icon.classList.replace('fa-sun', 'fa-moon');
    }
}

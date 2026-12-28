// Revision questions, keyed by task id. The first option is always the right one; the page shuffles them.
// Keep the order inside each task: saved results point at taskId.index.
const QUIZ = {
sd1: [["Which of these belongs to low-level design?", "Class diagrams and object relationships", "Choosing between SQL and NoSQL", "Deciding how many servers to run", "Placing a CDN in front of the app"]],
sd2: [["Which idea hides an object's internal data and exposes it only through methods?", "Encapsulation", "Inheritance", "Polymorphism", "Composition"], ["What does abstraction mainly do for the user of a class?", "Shows what it does and hides how", "Makes every field public", "Copies code from a parent", "Speeds up memory access"]],
sd3: [["A BankAccount balance must never go below zero. What is that rule called?", "An invariant", "An interface", "A constructor", "A destructor"], ["When does a constructor run?", "When an object is created", "When a class is compiled", "When a method is overridden", "When an object is printed"]],
sd4: [["Calling the same method on different child objects and getting different behaviour is…", "Runtime polymorphism", "Encapsulation", "Method overloading only", "Aggregation"], ["Inheritance models which relationship?", "Is-a", "Has-a", "Uses-a", "Knows-a"]],
sd5: [["What is a DTO for?", "Carrying data between layers or processes, without business logic", "Enforcing business rules", "Creating database tables", "Managing threads"], ["Why is composition often preferred over inheritance?", "Behaviour can be swapped with less coupling", "It uses no objects", "It removes the need for interfaces", "It always runs faster"]],
sd6: [["In a class diagram, a filled diamond means…", "Composition", "Inheritance", "Dependency", "Aggregation"], ["An 'Order' owns its 'OrderItems', which cannot exist without it. That is…", "Composition", "Aggregation", "Inheritance", "Realisation"]],
sd7: [["Which UML diagram shows messages between objects over time?", "Sequence diagram", "Class diagram", "Use case diagram", "ER diagram"], ["In a use case diagram, the stick figure is…", "An actor", "A class", "A lifeline", "An interface"]],
sd8: [["Students and courses have which cardinality?", "Many to many", "One to one", "One to many", "Many to one"], ["Total participation means…", "Every entity must take part in the relationship", "Only one entity takes part", "The relationship is optional", "The entity has no key"]],
sd9: [["How is a many-to-many relationship usually stored in tables?", "With a junction table holding both keys", "With a list in one column", "By merging both tables", "It cannot be stored"]],
sd10: [["Single responsibility means a class should have…", "One reason to change", "One method", "One object", "One parent class"], ["Adding a payment type by writing a new class, without editing old ones, follows…", "Open/closed principle", "Liskov substitution", "Interface segregation", "Single responsibility only"]],
sd11: [["A Penguin that throws an error on fly() inherited from Bird breaks…", "Liskov substitution", "Dependency inversion", "Open/closed", "Single responsibility"], ["Dependency inversion says high-level code should depend on…", "Abstractions", "Concrete classes", "Global variables", "The database driver"]],
sd12: [["Which pattern lets you switch an algorithm at runtime, such as UPI or card?", "Strategy", "Singleton", "Composite", "Adapter"], ["The context class in the strategy pattern holds…", "A reference to a strategy interface", "Every algorithm in an if-else", "A static instance", "A tree of children"]],
sd13: [["What does a factory separate from the calling code?", "Object creation", "Object deletion", "Database access", "Event handling"]],
sd14: [["What must a singleton's constructor be?", "Private", "Public", "Abstract", "Virtual"], ["What is a common criticism of singletons?", "Hidden global state makes testing hard", "They create too many objects", "They cannot hold data", "They need a database"]],
sd15: [["The observer pattern sets up which kind of dependency?", "One to many", "One to one", "Many to many", "None"], ["A stock changes price and 3 screens update. The stock is the…", "Subject", "Observer", "Adapter", "Factory"]],
sd16: [["You wrap a third-party payment SDK so it fits your own interface. Which pattern?", "Adapter", "Observer", "Factory", "Template method"]],
sd17: [["Files and folders treated through the same interface is an example of…", "Composite", "Singleton", "Strategy", "Adapter"]],
sd18: [["How does template method vary behaviour?", "Subclasses override steps of a fixed algorithm", "It swaps an object at runtime", "It wraps an interface", "It notifies subscribers"], ["Strategy relies mainly on…", "Composition", "Inheritance", "Global state", "Recursion"]],
sd19: [["Which model finishes each phase fully before the next?", "Waterfall", "Agile", "Scrum", "Kanban"], ["Requirements change every two weeks. Which model fits best?", "Agile", "Waterfall", "V-model", "None can handle it"]],
sd20: [["Testing one function on its own is…", "Unit testing", "Integration testing", "Acceptance testing", "E2E testing"], ["Black box testing means the tester…", "Does not look at the internal code", "Tests only the interface colours", "Writes the code first", "Tests in production"]],
sd21: [["What problem does consistent hashing reduce?", "Moving most keys when servers are added or removed", "Slow SQL joins", "Password leaks", "Large images"], ["What does a load balancer do?", "Spreads requests across servers", "Compresses the database", "Encrypts passwords", "Writes logs to disk"]],
sd22: [["Splitting one large table's rows across several databases is…", "Sharding", "Caching", "Replication", "Normalising"], ["What is the classic risk of a cache?", "Serving stale data", "Losing the source code", "Breaking foreign keys", "Doubling disk writes"]],
sd23: [["Why does a payment API need idempotency?", "So a retry does not charge twice", "So payments run in parallel", "So cards can be stored", "So the page loads faster"]],

ai1: [["How does ML differ from traditional programming?", "It learns rules from data instead of being given them", "It needs no data", "It cannot make mistakes", "It only works on images"], ["Which statement is right?", "Deep learning is a subset of ML, which is a subset of AI", "AI is a subset of deep learning", "ML and AI are unrelated", "ML is a subset of deep learning"]],
ai2: [["Grouping customers with no labels is…", "Unsupervised learning", "Supervised learning", "Reinforcement learning", "Regression"], ["Predicting a house price is…", "Regression", "Classification", "Clustering", "Reinforcement"]],
ai3: [["A numeric column has strong outliers. Which fill value is safer?", "Median", "Mean", "Maximum", "Zero"], ["When is dropping rows with missing values reasonable?", "When few rows are missing and at random", "When half the rows are missing", "Always", "Only for text columns"]],
ai4: [["Standardisation gives a column…", "Mean 0 and standard deviation 1", "Range 0 to 1 always", "Only positive values", "No outliers"], ["Which model is least affected by feature scaling?", "Decision tree", "K-nearest neighbours", "SVM", "K-means"]],
ai5: [["Encoding 'city' with no natural order usually calls for…", "One-hot encoding", "Ordinal encoding", "Min-max scaling", "Binning"], ["'Low, medium, high' suits…", "Ordinal encoding", "One-hot only", "Standardisation", "Hashing passwords"]],
ai6: [["Least squares picks the line that minimises…", "The sum of squared residuals", "The number of points", "The slope", "The largest value"], ["Which is an assumption of linear regression?", "Residuals have constant variance", "All features are categorical", "The target is binary", "There are no features"]],
ai7: [["The sigmoid function outputs values…", "Between 0 and 1", "Between -1 and 1", "Of any size", "That are whole numbers"], ["Logistic regression is mainly used for…", "Classification", "Clustering", "Dimensionality reduction", "Image generation"]],
ai8: [["Precision is…", "True positives out of all predicted positives", "True positives out of all actual positives", "Correct predictions out of all", "False negatives out of all"], ["Missing a fraud is very costly. Which metric matters most?", "Recall", "Precision", "Accuracy", "R-squared"]],
ai9: [["A model does great on training data and badly on new data. It has…", "High variance", "High bias", "Low variance", "No error"], ["What does cross-validation estimate?", "Performance on unseen data", "Training speed", "The number of features", "Data size"]],
ai10: [["Information gain measures…", "The drop in impurity after a split", "The depth of a tree", "The number of leaves", "Training time"], ["A single deep decision tree tends to…", "Overfit", "Underfit always", "Need scaled data", "Ignore features"]],
ai11: [["Why compare models with F1 on Titanic rather than accuracy alone?", "The classes are not balanced", "F1 is faster", "Accuracy needs a GPU", "F1 works without labels"]],
ai12: [["Gradient descent changes weights in the direction that…", "Lowers the loss", "Raises the loss", "Adds layers", "Shuffles the data"], ["A single perceptron cannot learn…", "XOR", "AND", "OR", "NOT"]],
ai13: [["Which maths rule is backpropagation built on?", "Chain rule", "Bayes' rule", "L'Hôpital's rule", "Cramer's rule"]],
ai14: [["Why do networks need non-linear activation functions?", "Without them, stacked layers act like one linear layer", "To save memory", "To remove bias", "To label data"], ["Plain RNNs struggle with long sequences because of…", "Vanishing or exploding gradients", "Too few labels", "One-hot encoding", "Large images"]],
ai15: [["Word embeddings place similar words…", "Close together in vector space", "In alphabetical order", "At the same point", "In separate files"], ["Tokenisation is…", "Splitting text into smaller units", "Translating text", "Encrypting text", "Summarising text"]],
ai16: [["Why does a transformer add positional information?", "Attention alone ignores word order", "To reduce vocabulary", "To label data", "To avoid training"]],
ai17: [["In self-attention, how are scores computed?", "Dot product of queries and keys", "Sum of values only", "Distance between tokens", "Sorting the keys"], ["What does softmax do to the attention scores?", "Turns them into weights that sum to 1", "Removes negative words", "Picks one token only", "Doubles them"]],

dm1: [["When is 'p implies q' false?", "p true, q false", "p false, q true", "Both false", "Both true"], ["p XOR q is true when…", "Exactly one is true", "Both are true", "Both are false", "At least one is true"]],
dm2: [["Which is equivalent to 'if p then q'?", "If not q then not p", "If q then p", "If not p then not q", "p and not q"]],
dm3: [["¬(p ∧ q) equals…", "¬p ∨ ¬q", "¬p ∧ ¬q", "p ∨ q", "p → q"], ["p ∨ ¬p is a…", "Tautology", "Contradiction", "Contingency", "Predicate"]],
dm4: [["In Boolean algebra, A + AB simplifies to…", "A", "B", "AB", "1"], ["Which gate alone can build every other gate?", "NAND", "AND", "OR", "XOR"]],
dm5: [["The negation of 'for all x, P(x)' is…", "There exists x with not P(x)", "For all x, not P(x)", "There exists x with P(x)", "No x exists"]],
dm6: [["From p → q and p, we conclude q. This is…", "Modus ponens", "Modus tollens", "Disjunctive syllogism", "Resolution"], ["From p → q and ¬q, we conclude…", "¬p", "p", "q", "Nothing"]],
dm7: [["The usual proof that √2 is irrational is by…", "Contradiction", "Induction", "Direct construction", "Exhaustion"], ["To prove p → q by contraposition, you assume…", "¬q", "p and ¬q", "q", "p"]],
dm8: [["In induction, what comes after the base case?", "Assume P(k), prove P(k+1)", "Prove P(k) for every k by hand", "Assume P(k+1)", "Disprove P(0)"]],
dm9: [["A loop invariant must hold…", "Before the loop and after every iteration", "Only at the end", "Only in the first iteration", "Never"]],
dm10: [["A set with n elements has how many subsets?", "2ⁿ", "n²", "n!", "2n"], ["Russell's paradox asks about the set of all sets that…", "Do not contain themselves", "Are infinite", "Are empty", "Contain numbers"]],
dm11: [["Which set is uncountable?", "Real numbers between 0 and 1", "Integers", "Rational numbers", "Even numbers"], ["Cantor's diagonal argument builds a number that…", "Differs from every number in the list", "Is the largest in the list", "Is rational", "Repeats the first row"]],

dv1: [["'Why did sales fall last month?' is which type of analytics?", "Diagnostic", "Descriptive", "Predictive", "Prescriptive"], ["In Sheets, $A$1 is…", "An absolute reference", "A relative reference", "A currency value", "An error"]],
dv2: [["Which function removes extra spaces from text?", "TRIM", "LEN", "SPLIT", "CLEANUP"]],
dv3: [["Which function adds values that meet several conditions?", "SUMIFS", "COUNTIF", "SUM", "AVERAGE"]],
dv4: [["What can INDEX-MATCH do that plain VLOOKUP cannot?", "Look up to the left", "Find exact matches", "Use text keys", "Work on numbers"], ["For an exact match, VLOOKUP's last argument should be…", "FALSE", "TRUE", "1", "Left out"]],
dv5: [["In a pivot table, where do you put the numbers to be summed?", "Values", "Rows", "Columns", "Filters"]],
dv6: [["Goal Seek finds…", "The input needed to reach a chosen result", "The largest cell", "Duplicate rows", "The best chart"], ["IFERROR(A1/B1, 0) returns 0 when…", "The division gives an error", "A1 is positive", "B1 is 1", "Always"]],
dv7: [["What does a slicer do in a dashboard?", "Lets viewers filter charts and tables", "Splits text into columns", "Deletes rows", "Locks the sheet"]],
dv8: [["a = np.array([5,6,7,8]). What is a[1:3]?", "[6, 7]", "[5, 6, 7]", "[6, 7, 8]", "[5, 6]"], ["Why are NumPy arrays faster than Python lists for maths?", "One data type in contiguous memory", "They are sorted", "They use strings", "They skip errors"]],
dv9: [["What does a[a > 10] return?", "Only the elements above 10", "True or False for each element", "The count above 10", "The first element above 10"], ["Shapes (3,1) and (1,4) broadcast to…", "(3,4)", "(1,1)", "(4,3)", "An error"]],
dv10: [["A single column of a DataFrame is a…", "Series", "List", "Tuple", "Matrix"], ["df.loc selects by…", "Label", "Position only", "Data type", "Random sample"]],
dv11: [["How do you combine two filter conditions in pandas?", "(cond1) & (cond2)", "cond1 and cond2", "cond1 && cond2", "cond1 + cond2"]],

pm1a: [["Your rules say each day must produce something visible. Which counts?", "A published post", "An hour of reading", "Watching a talk", "Planning tomorrow"]],
pm1b: [["Which best describes a product manager's main job?", "Decide what problem to solve and why", "Write all the code", "Manage engineers' leave", "Design every screen"]],
pm2a: [["In Inspired, which risk asks 'will customers buy or choose to use this?'", "Value risk", "Feasibility risk", "Usability risk", "Viability risk"]],
pm2b: [["What should a teardown start with?", "The user and the problem", "A list of new features", "The colour palette", "The company's share price"]],
pm3a: [["Jobs to be done says customers…", "Hire a product to make progress", "Buy by age group", "Always want more features", "Choose the cheapest option"]],
pm3b: [["Which is a job rather than a feature?", "Pay my share of dinner without awkwardness", "Dark mode", "QR scanner", "Push notifications"]],
pm4a: [["AARRR stands for acquisition, activation, retention, referral and…", "Revenue", "Research", "Reach", "Reliability"], ["DAU/MAU mainly shows…", "How often users come back", "Total revenue", "Cost per install", "App size"]],
pm4b: [["100 install, 60 sign up, 15 transact. Where is the biggest percentage drop?", "Sign up to transact", "Install to sign up", "Both are equal", "Cannot tell"]],
pm5a: [["RICE score equals…", "Reach × Impact × Confidence ÷ Effort", "Reach + Impact + Confidence + Effort", "Impact ÷ Reach", "Effort × Confidence"]],
pm6a: [["Which is a good Mom Test question?", "When did you last split a bill, and how?", "Would you use my app?", "Do you like this idea?", "How much would you pay for it?"]],
pm6b: [["Which SQL clause filters rows?", "WHERE", "ORDER BY", "SELECT", "LIMIT"], ["A LEFT JOIN keeps…", "All rows from the left table", "Only matching rows", "All rows from both tables", "Only unmatched rows"]],
pm8: [["Which resume bullet is strongest?", "Grew club sign-ups 40% in 2 months by redesigning the form", "Responsible for club sign-ups", "Hard-working team player", "Worked on various projects"]],
pm10: [["A good first cold message asks for…", "A small favour, such as one question", "A job", "A referral straight away", "An hour-long call"]],

qf1: [["The buy side mainly…", "Manages money by investing in assets", "Creates and sells securities for clients", "Regulates markets", "Runs exchanges"], ["Hedging means…", "Reducing a risk you already hold", "Doubling a position", "Avoiding taxes", "Trading without capital"]],
qf2: [["How many ways can you choose 2 people from 5?", "10", "20", "25", "7"]],
qf3: [["P(A | B) equals…", "P(A and B) ÷ P(B)", "P(A) × P(B)", "P(B) ÷ P(A)", "P(A) + P(B)"], ["A test for a rare disease comes back positive. The chance of disease is often low because of…", "The low base rate", "The test's price", "Independence", "A large sample"]],
qf4: [["₹110 in one year at 10% is worth how much today?", "₹100", "₹99", "₹121", "₹110"], ["If interest rates rise, the present value of future cash…", "Falls", "Rises", "Stays the same", "Becomes negative"]],
qf5: [["Expected value of one fair die roll?", "3.5", "3", "4", "6"], ["Linearity of expectation needs the variables to be…", "Nothing special; it always holds", "Independent", "Normal", "Positive"]],
qf6: [["A price goes from 100 to 105. The simple return is…", "5%", "105%", "0.5%", "4.8%"], ["Daily volatility becomes yearly by multiplying by about…", "√252", "252", "365", "12"]],
qf7: [["About how much of a normal distribution lies within 2 standard deviations?", "95%", "68%", "99.7%", "50%"], ["Compared with a normal curve, real stock returns usually have…", "Fatter tails", "Thinner tails", "No tails", "Only positive values"]],

tr1: [["What happens in an IPO?", "A company sells shares to the public for the first time", "A company buys back shares", "Two companies merge", "A share is split"], ["Who regulates India's securities markets?", "SEBI", "RBI", "NSE", "IRDAI"]],
tr2: [["NIFTY 50 is…", "An index of 50 large NSE companies", "A list of 50 brokers", "A mutual fund", "A BSE index of 30 companies"]],
tr3: [["Which order guarantees the price limit but not that it fills?", "Limit order", "Market order", "Stop-loss market order", "None"], ["After a 1:1 bonus, the share price roughly…", "Halves", "Doubles", "Stays the same", "Goes to zero"]],
tr4: [["A candlestick shows which four prices?", "Open, high, low, close", "Bid, ask, last, volume", "Open, mean, median, close", "High, low, VWAP, close"]],
tr5: [["A doji has…", "Open and close almost equal", "A very long body", "No high or low", "A gap up"], ["A hammer is read as a possible bullish sign when it appears…", "After a downtrend", "After an uptrend", "In a sideways market only", "At market open"]],
tr6: [["In a bullish engulfing pattern, the second candle…", "Fully covers the first candle's body", "Is smaller than the first", "Is a doji", "Gaps down and closes lower"]],
tr7: [["Support is a price area where…", "Buying has tended to stop falls", "Selling has tended to stop rises", "Trading is halted", "Dividends are paid"]],
tr8: [["RSI above 70 is usually called…", "Overbought", "Oversold", "Neutral", "Divergent"], ["Compared with a simple moving average, an EMA…", "Gives more weight to recent prices", "Ignores recent prices", "Uses volume only", "Never changes"]],
tr9: [["Capital ₹1,00,000, risk 1% per trade, stop ₹10 away. How many shares?", "100", "1,000", "10", "500"]],

ds1: [["Fastest simple way to detect a duplicate in an array?", "Hash set, O(n)", "Nested loops, O(n²)", "Binary search, O(log n)", "Recursion, O(2ⁿ)"]],
ds2: [["How do you check an anagram in O(n)?", "Compare character counts", "Compare first letters", "Reverse the string", "Compare lengths only"]],
ds3: [["In one-pass Two Sum, what does the hash map store?", "Each value and its index", "Each pair of values", "Only the target", "Sorted values"]],
ds4: [["Which algorithm finds the majority element in O(1) space?", "Boyer-Moore voting", "Merge sort", "Kadane", "Dijkstra"]],
ds5: [["Move Zeroes in place uses…", "A write pointer for the next non-zero", "A stack", "A new array", "Binary search"]],
ds6: [["A good hash key for grouping anagrams is…", "The sorted word or its letter counts", "The word's length", "Its first letter", "Its index"]],
ds7: [["Top K frequent in O(n) uses…", "Bucket sort by frequency", "Bubble sort", "Two pointers", "Recursion"]],
ds8: [["Product Except Self without division uses…", "Prefix and suffix products", "A heap", "A sliding window", "A set"]],
ds9: [["The palindrome check uses pointers that…", "Move from both ends inward", "Both start at the left", "Move randomly", "Start in the middle only"]],
ds10: [["In sorted Two Sum, the sum is too big. You…", "Move the right pointer left", "Move the left pointer right", "Restart", "Sort again"]],
ds11: [["Best time complexity of the usual 3Sum solution?", "O(n²)", "O(n)", "O(n³)", "O(log n)"]],
ds12: [["In Container With Most Water, which pointer moves?", "The one at the shorter line", "The one at the taller line", "Always the left", "Both"]],
ds13: [["Best Time to Buy and Sell: what do you track?", "The lowest price so far", "The average price", "The last price only", "The highest price first"]],
ds14: [["When a repeated character enters the window, you…", "Move the left edge past its last position", "Clear the string", "Move the right edge back", "Stop"]],
ds15: [["In Longest Repeating Character Replacement, a window is valid when…", "Length minus the top count is at most k", "All characters differ", "Its length equals k", "It has k vowels"]],
ds16: [["Matching brackets is a natural fit for a…", "Stack", "Queue", "Heap", "Graph"]],
ds17: [["Min Stack returns the minimum in O(1) by…", "Storing the minimum so far with each item", "Sorting on each call", "Scanning the stack", "Using binary search"]],
ds18: [["In reverse Polish notation, on an operator you…", "Pop two numbers, compute, push the result", "Push the operator", "Pop one number", "Clear the stack"]],
ds19: [["Daily Temperatures is solved in O(n) with a…", "Monotonic stack", "Min heap", "Hash set", "Trie"]],
ds20: [["Binary search needs the data to be…", "Sorted", "Unique", "Positive", "Small"]],
ds21: [["An m×n fully sorted matrix can be searched in…", "O(log(mn))", "O(mn)", "O(m+n) at best", "O(n²)"]],
ds22: [["Koko Eating Bananas runs binary search over…", "The eating speed", "The pile index", "The number of piles", "The hours in a day"]],
ds23: [["Finding the minimum in a rotated array: if nums[mid] > nums[right], the minimum is…", "To the right of mid", "To the left of mid", "At mid", "At index 0"]],
ds24: [["In a rotated sorted array, at each step…", "At least one half is sorted", "Both halves are unsorted", "The middle is the minimum", "The left half is sorted always"]],
ds25: [["Reversing a linked list iteratively needs…", "Previous, current and next pointers", "An extra array", "A heap", "Two lists"]],
ds26: [["Why use a dummy node when merging lists?", "It avoids special handling of the head", "It saves time complexity", "It sorts the list", "It detects cycles"]],
ds27: [["Floyd's cycle detection uses…", "Slow and fast pointers", "A sorted list", "Recursion only", "A stack"]],
ds28: [["Reorder List combines finding the middle, merging and…", "Reversing the second half", "Sorting", "Hashing values", "Removing duplicates"]],
ds29: [["Removing the nth node from the end in one pass uses…", "Two pointers n apart", "Two full passes", "A queue of all nodes", "Binary search"]],
ds30: [["When adding two linked-list numbers, what passes to the next digit?", "The carry", "The sum", "The index", "The length"]],
ds31: [["In Kadane's algorithm, you restart the subarray when…", "The running sum before it is negative", "You see a zero", "The array ends", "The number is odd"]],
ds32: [["Water trapped above a bar depends on…", "The smaller of the tallest bars on each side", "The taller of the two sides", "Its index", "The average height"]]
};

const Quiz = (() => {
  const EVERY = 15, SIZE = 20;
  // Small seeded shuffle, so a half-finished test looks the same after a refresh.
  const rand = seed => { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; };
  const shuffle = (a, seed) => { const r = rand(seed); a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const get = qid => { const [t, i] = qid.split('.'); return QUIZ[t] && QUIZ[t][i]; };
  const options = (qid, seed) => shuffle([1, 2, 3, 4], seed + qid);
  const day = (n, start, add) => add(start, EVERY * n - 1);

  // Dates: day 15, day 30, day 45… Only the latest one counts, since it covers everything before it.
  function due(today, tests, start, add) {
    let n = 0; while (day(n + 1, start, add) <= today) n++;
    const k = n ? day(n, start, add) : null;
    return { due: k && !tests[k] ? k : null, next: day(n + 1, start, add), last: k };
  }
  // Up to 20 questions on finished tasks: earlier mistakes first, then an even spread of subjects.
  function pick(done, tests, seed, trackOf) {
    const pool = Object.keys(QUIZ).filter(t => done[t]).flatMap(t => QUIZ[t].map((_, i) => t + '.' + i));
    const lastTest = Object.keys(tests).sort().pop();
    const out = shuffle((lastTest ? tests[lastTest].w : []).filter(q => pool.includes(q)), seed).slice(0, 8);
    const groups = {};
    for (const q of shuffle(pool, seed)) if (!out.includes(q)) (groups[trackOf(q.split('.')[0])] ||= []).push(q);
    const names = shuffle(Object.keys(groups).sort(), seed);
    while (out.length < SIZE && names.some(n => groups[n].length)) for (const n of names) if (groups[n].length && out.length < SIZE) out.push(groups[n].pop());
    return shuffle(out, seed + 'order');
  }
  return { due, pick, get, options, EVERY, SIZE };
})();
if (typeof module !== 'undefined') module.exports = { QUIZ, Quiz };

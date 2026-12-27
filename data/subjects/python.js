/* Python & Pandas: topics, multiple-choice questions and hands-on labs */
(()=>{

/* ============================================================
   TOPICS  (21 topics, exactly as listed)
   ============================================================ */
const PYDOC='https://docs.python.org/3/';
const PD='https://pandas.pydata.org/docs/';
const TOPICS=[
 {id:'li',name:'List',res:[
  ['Python docs – More on lists',PYDOC+'tutorial/datastructures.html#more-on-lists'],
  ['Python docs – list type reference',PYDOC+'library/stdtypes.html#list'],
  ['W3Schools – Python Lists','https://www.w3schools.com/python/python_lists.asp']]},
 {id:'tu',name:'Tuple',res:[
  ['Python docs – Tuples and sequences',PYDOC+'tutorial/datastructures.html#tuples-and-sequences'],
  ['Python docs – tuple type reference',PYDOC+'library/stdtypes.html#tuples'],
  ['W3Schools – Python Tuples','https://www.w3schools.com/python/python_tuples.asp']]},
 {id:'di',name:'Dict',res:[
  ['Python docs – Dictionaries',PYDOC+'tutorial/datastructures.html#dictionaries'],
  ['Python docs – dict type reference',PYDOC+'library/stdtypes.html#mapping-types-dict'],
  ['Python docs – collections.defaultdict',PYDOC+'library/collections.html#collections.defaultdict']]},
 {id:'se',name:'Set',res:[
  ['Python docs – Sets',PYDOC+'tutorial/datastructures.html#sets'],
  ['Python docs – set / frozenset reference',PYDOC+'library/stdtypes.html#set-types-set-frozenset'],
  ['W3Schools – Python Sets','https://www.w3schools.com/python/python_sets.asp']]},
 {id:'la',name:'Lambda',res:[
  ['Python docs – Lambda expressions',PYDOC+'tutorial/controlflow.html#lambda-expressions'],
  ['W3Schools – Python Lambda','https://www.w3schools.com/python/python_lambda.asp'],
  ['Python docs – Functional programming HOWTO',PYDOC+'howto/functional.html']]},
 {id:'ge',name:'Generators',res:[
  ['Python docs – Generators (tutorial)',PYDOC+'tutorial/classes.html#generators'],
  ['Python docs – Functional HOWTO: generators',PYDOC+'howto/functional.html#generators'],
  ['Python docs – yield expressions',PYDOC+'reference/expressions.html#yield-expressions']]},
 {id:'it',name:'Iterators',res:[
  ['Python docs – Iterators (tutorial)',PYDOC+'tutorial/classes.html#iterators'],
  ['Python docs – Iterator types',PYDOC+'library/stdtypes.html#iterator-types'],
  ['Python docs – itertools',PYDOC+'library/itertools.html']]},
 {id:'de',name:'Decorators',res:[
  ['Python docs – Function definitions (decorators)',PYDOC+'reference/compound_stmts.html#function-definitions'],
  ['Python docs – functools.wraps',PYDOC+'library/functools.html#functools.wraps'],
  ['PEP 318 – Decorators for functions and methods','https://peps.python.org/pep-0318/']]},
 {id:'cm',name:'Context Managers',res:[
  ['Python docs – with statement context managers',PYDOC+'reference/datamodel.html#context-managers'],
  ['Python docs – contextlib',PYDOC+'library/contextlib.html'],
  ['Python docs – The with statement',PYDOC+'reference/compound_stmts.html#the-with-statement']]},
 {id:'mt',name:'Multithreading',res:[
  ['Python docs – threading',PYDOC+'library/threading.html'],
  ['Python docs – concurrent.futures',PYDOC+'library/concurrent.futures.html'],
  ['Python docs – queue',PYDOC+'library/queue.html'],
  ['Python docs – GIL (glossary)',PYDOC+'glossary.html#term-global-interpreter-lock']]},
 {id:'mp',name:'Multiprocessing',res:[
  ['Python docs – multiprocessing',PYDOC+'library/multiprocessing.html'],
  ['Python docs – multiprocessing programming guidelines',PYDOC+'library/multiprocessing.html#programming-guidelines'],
  ['Python docs – concurrent.futures.ProcessPoolExecutor',PYDOC+'library/concurrent.futures.html#processpoolexecutor']]},
 {id:'lo',name:'Logging',res:[
  ['Python docs – Logging HOWTO',PYDOC+'howto/logging.html'],
  ['Python docs – Logging Cookbook',PYDOC+'howto/logging-cookbook.html'],
  ['Python docs – logging.handlers',PYDOC+'library/logging.handlers.html']]},
 {id:'ex',name:'Exception Handling',res:[
  ['Python docs – Errors and exceptions (tutorial)',PYDOC+'tutorial/errors.html'],
  ['Python docs – Built-in exceptions',PYDOC+'library/exceptions.html'],
  ['W3Schools – Python Try Except','https://www.w3schools.com/python/python_try_except.asp']]},
 {id:'pm',name:'Pandas Merge',res:[
  ['pandas guide – Merge, join, concatenate',PD+'user_guide/merging.html'],
  ['pandas API – DataFrame.merge',PD+'reference/api/pandas.DataFrame.merge.html'],
  ['pandas API – DataFrame.join',PD+'reference/api/pandas.DataFrame.join.html']]},
 {id:'pg',name:'Pandas GroupBy',res:[
  ['pandas guide – Group by: split-apply-combine',PD+'user_guide/groupby.html'],
  ['pandas API – DataFrame.groupby',PD+'reference/api/pandas.DataFrame.groupby.html'],
  ['Kaggle Learn – Pandas (free course)','https://www.kaggle.com/learn/pandas']]},
 {id:'pw',name:'Pandas Window Operations',res:[
  ['pandas guide – Windowing operations',PD+'user_guide/window.html'],
  ['pandas API – DataFrame.rolling',PD+'reference/api/pandas.DataFrame.rolling.html'],
  ['pandas API – DataFrame.expanding',PD+'reference/api/pandas.DataFrame.expanding.html']]},
 {id:'pp',name:'Pandas Pivot',res:[
  ['pandas guide – Reshaping and pivot tables',PD+'user_guide/reshaping.html'],
  ['pandas API – pivot_table',PD+'reference/api/pandas.pivot_table.html'],
  ['pandas API – crosstab',PD+'reference/api/pandas.crosstab.html']]},
 {id:'pme',name:'Pandas Melt',res:[
  ['pandas guide – Reshaping (melt)',PD+'user_guide/reshaping.html'],
  ['pandas API – melt',PD+'reference/api/pandas.melt.html'],
  ['pandas API – wide_to_long',PD+'reference/api/pandas.wide_to_long.html']]},
 {id:'pa',name:'Pandas Apply',res:[
  ['pandas guide – Function application',PD+'user_guide/basics.html#function-application'],
  ['pandas API – DataFrame.apply',PD+'reference/api/pandas.DataFrame.apply.html'],
  ['pandas API – Series.map',PD+'reference/api/pandas.Series.map.html']]},
 {id:'pv',name:'Pandas Vectorization',res:[
  ['pandas guide – Essential basic functionality',PD+'user_guide/basics.html'],
  ['NumPy – Broadcasting','https://numpy.org/doc/stable/user/basics.broadcasting.html'],
  ['numpy.where / numpy.select','https://numpy.org/doc/stable/reference/generated/numpy.select.html']]},
 {id:'po',name:'Pandas Performance Optimization',res:[
  ['pandas guide – Enhancing performance',PD+'user_guide/enhancingperf.html'],
  ['pandas guide – Scaling to large datasets',PD+'user_guide/scale.html'],
  ['Kaggle Learn – Pandas (free course)','https://www.kaggle.com/learn/pandas']]}
];

const PRACTICE=[
 ['Python Tutor (visualise code)','https://pythontutor.com/'],['Real Python (free articles)','https://realpython.com/'],
 ['Exercism – Python track','https://exercism.org/tracks/python'],['HackerRank Python','https://www.hackerrank.com/domains/python'],
 ['LeetCode – Intro to Pandas','https://leetcode.com/studyplan/introduction-to-pandas/'],['Kaggle Learn','https://www.kaggle.com/learn'],
 ['pandas-exercises (GitHub)','https://github.com/guipsamora/pandas_exercises'],['Google Colab (free notebooks)','https://colab.research.google.com/']];

/* ============================================================
   QUESTION BANK
   Q(topic, difficulty 1-3, question, codeOrNull, [correct, wrong, wrong, wrong], explanation)
   The CORRECT answer is always written first; options are shuffled at runtime.
   Backticks in text render as inline code.
   Questions are original, written to match concepts in the free docs/tutorials linked above.
   ============================================================ */
const BANK=[];
const Q=(t,d,q,c,o,e)=>BANK.push({t,d,q,c,o,e});

/* ---------- LIST ---------- */
Q('li',1,"What does this print?",
`a = [1, 2, 3]
b = a
b.append(4)
print(a)`,
 ["[1, 2, 3, 4]","[1, 2, 3]","[4]","An error"],
 "`b = a` copies the reference, not the list. Both names point to the same object, so the append is visible through `a`. Use `a.copy()` or `a[:]` for a shallow copy.");
Q('li',2,"What does this print?",
`x = [[0] * 2] * 2
x[0][0] = 1
print(x)`,
 ["[[1, 0], [1, 0]]","[[1, 0], [0, 0]]","[[0, 0], [0, 0]]","[[1, 1], [0, 0]]"],
 "`[[0]*2] * 2` repeats a reference to the SAME inner list twice. Build independent rows with a comprehension: `[[0]*2 for _ in range(2)]`.");
Q('li',2,"Which list operation takes O(n) time because every element must shift?",null,
 ["`lst.insert(0, v)`","`lst.append(v)`","`lst[i]` (index lookup)","`lst.pop()` (remove last)"],
 "Inserting at the front moves all existing elements. append and pop-from-end are amortised O(1); indexing is O(1). Use `collections.deque` for fast operations at both ends.");
Q('li',2,"What does this print?",
`a = [1, 2, 3, 4, 5]
print(a[::-2])`,
 ["[5, 3, 1]","[1, 3, 5]","[5, 4, 3, 2, 1]","[4, 2]"],
 "A step of -2 walks backwards from the end, taking every second element: 5, 3, 1.");
Q('li',3,"What does this print?",
`a = [1]
b = a
a = a + [2]
print(b, a)`,
 ["[1] [1, 2]","[1, 2] [1, 2]","[1] [1]","[1, 2] [1]"],
 "`a = a + [2]` builds a NEW list and rebinds `a`; `b` still points to the old list. (`a += [2]` would instead mutate in place via `__iadd__`, and `b` would see it.)");
Q('li',2,"What does this print?",
`a = [2, 4, 6, 8]
for x in a:
    if x % 2 == 0:
        a.remove(x)
print(a)`,
 ["[4, 8]","[]","[2, 4, 6, 8]","An error"],
 "Removing while iterating shifts elements under the loop's index, so items get skipped. Iterate over a copy (`for x in a[:]`) or build a new list with a comprehension.");

/* ---------- TUPLE ---------- */
Q('tu',1,"What happens here?",
`t = (1, 2, 3)
t[0] = 9`,
 ["TypeError – tuples do not support item assignment","t becomes (9, 2, 3)","IndexError","Nothing; the assignment is ignored"],
 "Tuples are immutable sequences: you cannot rebind their items.");
Q('tu',1,"Which expression creates a tuple with ONE element?",null,
 ["`(5,)`","`(5)`","`tuple(5)`","`[5]`"],
 "The comma makes the tuple, not the parentheses. `(5)` is just the int 5, and `tuple(5)` raises TypeError (an int is not iterable).");
Q('tu',2,"What does this print?",
`t = ([1, 2], 3)
t[0].append(9)
print(t)`,
 ["([1, 2, 9], 3)","([1, 2], 3)","TypeError","([1, 2], 3, 9)"],
 "Immutability is shallow: the tuple always holds the same list object, but that list can still be mutated.");
Q('tu',2,"Which of these can be used as a dictionary key?",null,
 ["`(1, 2)`","`[1, 2]`","`([1], 2)`","`{1, 2}`"],
 "Keys must be hashable. A tuple is hashable only if ALL its elements are. Lists and sets are unhashable; `([1], 2)` fails because it contains a list.");
Q('tu',2,"What is `b` after this unpacking?",
`a, *b, c = (1, 2, 3, 4, 5)`,
 ["[2, 3, 4]","(2, 3, 4)","[2, 3, 4, 5]","SyntaxError"],
 "The starred target collects the leftovers into a LIST, even when the source is a tuple.");
Q('tu',3,"What happens when this runs?",
`t = ([1],)
t[0] += [2]`,
 ["TypeError is raised, yet the inner list ends up as [1, 2]","TypeError and the list stays [1]","It works silently; t is ([1, 2],)","SyntaxError"],
 "`+=` first mutates the list in place (success), then tries to assign the result back into the tuple slot (TypeError). A famous gotcha.");

/* ---------- DICT ---------- */
Q('di',1,"`d = {'a': 1}`. What do `d.get('b')` and `d['b']` do?",null,
 ["`get` returns None; the subscript raises KeyError","Both return None","Both raise KeyError","`get` raises KeyError; the subscript returns None"],
 "`d.get(key, default=None)` never raises for a missing key; `d[key]` does.");
Q('di',2,"What is the iteration order of a dict in Python 3.7+?",null,
 ["Insertion order (guaranteed by the language)","Sorted by key","Random on each run","Sorted by hash value"],
 "Insertion order became an official language guarantee in 3.7 (an implementation detail of CPython 3.6).");
Q('di',2,"What does `d.setdefault('k', []).append(1)` do?",null,
 ["Inserts 'k' with an empty list if it is missing, then appends 1 to that list","Replaces any existing value of 'k' with [1]","Raises KeyError if 'k' is missing","Returns None and appends nothing"],
 "`setdefault` returns the existing value or inserts and returns the default. `collections.defaultdict(list)` is the cleaner idiom for grouping.");
Q('di',2,"In Python 3.9+, what is the result of `{'a': 1, 'b': 2} | {'b': 3}`?",null,
 ["{'a': 1, 'b': 3}","{'a': 1, 'b': 2}","{'a': 1, 'b': 5}","TypeError"],
 "The dict union operator merges, and keys from the RIGHT operand win on conflicts. (`{**d1, **d2}` behaves the same.)");
Q('di',3,"What happens when this runs?",
`d = {'a': 1, 'b': 2}
for k in d:
    d[k + 'x'] = 0`,
 ["RuntimeError: dictionary changed size during iteration","It adds 'ax' and 'bx' and finishes","Infinite loop","KeyError"],
 "Adding or removing keys while iterating a dict is not allowed. Iterate over `list(d)` (a snapshot) instead. Changing values of existing keys is fine.");
Q('di',2,"What does this print?",
`from collections import defaultdict
d = defaultdict(int)
d['a'] += 1
print(d['a'], d['b'])`,
 ["1 0","1 KeyError","1 None","KeyError"],
 "A missing key triggers the default factory (`int()` → 0) and the key is inserted. Accessing `d['b']` therefore creates it.");

/* ---------- SET ---------- */
Q('se',1,"What is `len({1, 2, 2, 3})`?",null,
 ["3","4","2","TypeError"],
 "Sets store unique elements, so the duplicate 2 collapses.");
Q('se',1,"What is `type({})`?",null,
 ["dict","set","frozenset","tuple"],
 "Empty braces create an empty DICT. Create an empty set with `set()`.");
Q('se',2,"What is `{1, 2, 3} ^ {2, 3, 4}`?",null,
 ["{1, 4}","{2, 3}","{1, 2, 3, 4}","{1}"],
 "`^` is the symmetric difference: elements in exactly one of the two sets. `&` is intersection, `|` is union, `-` is difference.");
Q('se',2,"Which line raises TypeError?",null,
 ["`set([[1, 2], [3]])`","`set([(1, 2), (3,)])`","`set('hello')`","`set(range(5))`"],
 "Set members must be hashable. Lists are not; tuples (of hashables) are.");
Q('se',2,"What is the difference between `s.remove(x)` and `s.discard(x)`?",null,
 ["`remove` raises KeyError if x is absent; `discard` does nothing","`discard` raises KeyError; `remove` does nothing","`remove` removes all copies; `discard` removes one","There is no difference"],
 "Use `discard` when absence is fine, `remove` when absence signals a bug.");
Q('se',3,"What is `{1, True, 1.0}`?",null,
 ["{1}","{1, True, 1.0}","{1, True}","TypeError"],
 "`1 == True == 1.0` and they share the same hash, so they are the same set element. The first inserted object (1) is kept.");

/* ---------- LAMBDA ---------- */
Q('la',1,"What does `(lambda x, y: x + y)(2, 3)` evaluate to?",null,
 ["5","A function object","(2, 3)","SyntaxError"],
 "The lambda is created and called immediately with 2 and 3.");
Q('la',2,"What does this return?",
`sorted([(1, 'b'), (2, 'a')], key=lambda t: t[1])`,
 ["[(2, 'a'), (1, 'b')]","[(1, 'b'), (2, 'a')]","[('a', 2), ('b', 1)]","TypeError"],
 "The key function extracts the second element, so the tuples sort by 'a' < 'b'.");
Q('la',2,"What is a hard limitation of a lambda?",null,
 ["Its body must be a single expression – no statements such as assignment, return, or while","It can take at most one argument","It cannot be passed to other functions","It cannot access outer variables"],
 "`lambda x: y = x` is a SyntaxError. For anything bigger, use `def`.");
Q('la',3,"What does this print?",
`fs = [lambda: i for i in range(3)]
print([f() for f in fs])`,
 ["[2, 2, 2]","[0, 1, 2]","[0, 0, 0]","[3, 3, 3]"],
 "Closures capture the VARIABLE, not its value (late binding). By the time they run, `i` is 2. Fix with a default argument: `lambda i=i: i`.");
Q('la',2,"What does this return?",
`list(map(lambda x: x * 2,
         filter(lambda x: x % 2, [1, 2, 3, 4, 5])))`,
 ["[2, 6, 10]","[4, 8]","[2, 4, 6, 8, 10]","[1, 3, 5]"],
 "`filter` keeps odd numbers (truthy remainder): 1, 3, 5. `map` doubles them: 2, 6, 10.");
Q('la',2,"PEP 8 discourages `f = lambda x: 2 * x`. What does it recommend?",null,
 ["`def f(x): return 2 * x` – the function then has a real name in tracebacks","Always use lambda for one-liners","Use `exec`","Use a class with `__call__`"],
 "Assigning a lambda to a name gains nothing over `def` and loses a meaningful `__name__`. Lambdas shine as short inline arguments.");

/* ---------- GENERATORS ---------- */
Q('ge',1,"What happens when you CALL a function containing `yield`?",null,
 ["It returns a generator object without running the body yet","It runs the whole body and returns a list","It runs up to the first yield and returns that value","It raises SyntaxError"],
 "The body starts executing only on the first `next()` call.");
Q('ge',2,"What does the third `next(x)` do?",
`def g():
    yield 1
    yield 2

x = g()
print(next(x), next(x))
next(x)`,
 ["Raises StopIteration","Returns None","Restarts the generator","Returns 2 again"],
 "When the generator body finishes, it raises StopIteration. A `for` loop handles that for you.");
Q('ge',2,"Why is `sum(x * x for x in range(10**7))` more memory-friendly than `sum([x * x for x in range(10**7)])`?",null,
 ["The generator expression yields values lazily, so only one item exists at a time","It uses multiple CPU cores","Generators are cached on disk","It is not – both use the same memory"],
 "The list comprehension builds all 10 million items first; the generator expression streams them to `sum`.");
Q('ge',2,"What does this print?",
`g = (x for x in range(3))
print(list(g), list(g))`,
 ["[0, 1, 2] []","[0, 1, 2] [0, 1, 2]","[] []","[0, 1, 2] error"],
 "Generators are single-use iterators. Once exhausted, they stay empty.");
Q('ge',3,"What does `yield from sub()` do inside a generator?",null,
 ["Delegates to the sub-generator, yielding its values and forwarding send()/throw(); evaluates to its return value","Yields the sub generator object itself as one item","Runs `sub()` in a new thread","Discards the sub-generator's values"],
 "It is more than `for v in sub(): yield v`: it also passes sent values and exceptions through and captures the sub-generator's `return` value.");
Q('ge',3,"What does this print?",
`def acc():
    total = 0
    while True:
        x = yield total
        total += x

a = acc()
next(a)
print(a.send(5), a.send(10))`,
 ["5 15","0 5","5 10","15 15"],
 "`next(a)` primes the generator to the first `yield` (0). `send(5)` makes `x = 5`, total becomes 5 and 5 is yielded; `send(10)` gives 15.");

/* ---------- ITERATORS ---------- */
Q('it',1,"Which methods define the iterator protocol?",null,
 ["An iterable has `__iter__`; an iterator has `__next__` (and `__iter__` returning itself)","`__getitem__` and `__len__`","`__enter__` and `__exit__`","`__call__` and `__init__`"],
 "`iter(obj)` calls `obj.__iter__()`; `next(it)` calls `it.__next__()`.");
Q('it',2,"What does this print?",
`it = iter([1, 2, 3])
next(it)
print(list(it))`,
 ["[2, 3]","[1, 2, 3]","[3]","[]"],
 "The iterator already consumed 1, so only the remaining items are collected.");
Q('it',2,"What does `next(it, 'done')` do when `it` is exhausted?",null,
 ["Returns 'done' instead of raising StopIteration","Raises StopIteration","Restarts the iterator","Returns None"],
 "The optional second argument is a default for the exhausted case.");
Q('it',2,"How does a `for` loop know when to stop?",null,
 ["The iterator raises StopIteration, which the loop catches silently","It checks `len()` first","It stops when the iterator returns None","It compares the index with a maximum"],
 "`for` repeatedly calls `next()` and ends cleanly on StopIteration.");
Q('it',3,"What does the two-argument form `iter(callable, sentinel)` do?",null,
 ["Calls `callable()` repeatedly until it returns the sentinel value","Iterates over `callable` and `sentinel` together","Raises TypeError","Calls `callable` once and caches the result"],
 "Handy for patterns like `iter(lambda: f.read(4096), b'')` to read a file in chunks.");
Q('it',2,"What happens with `next([1, 2, 3])`?",null,
 ["TypeError: 'list' object is not an iterator","Returns 1","Returns [2, 3]","StopIteration"],
 "A list is iterable but not an iterator. You need `next(iter(lst))`.");

/* ---------- DECORATORS ---------- */
Q('de',1,"What is placing `@dec` above `def f(): ...` equivalent to?",null,
 ["`f = dec(f)` right after the function definition","`dec = f(dec)`","`f = dec`","`dec(f())`"],
 "A decorator is just a callable that takes the function and returns a replacement.");
Q('de',2,"Why use `functools.wraps(func)` inside a decorator?",null,
 ["It copies `__name__`, `__doc__`, etc. from the wrapped function onto the wrapper","It makes the wrapper run faster","It makes the decorator thread-safe","It lets the decorator take arguments"],
 "Without it, every decorated function reports itself as `wrapper`, which hurts debugging, docs and introspection.");
Q('de',2,"`@retry(3)` uses a decorator factory that takes an argument. What is it equivalent to?",null,
 ["`f = retry(3)(f)`","`f = retry(f, 3)`","`f = retry(3, f())`","`retry(3); f = f`"],
 "`retry(3)` is evaluated first and returns the real decorator, which is then applied to `f`. That is why argument-taking decorators need three nested levels.");
Q('de',3,"What does this print?",
`def a(f):
    def w(): return '<a>' + f() + '</a>'
    return w

def b(f):
    def w(): return '<b>' + f() + '</b>'
    return w

@a
@b
def hi(): return 'hi'

print(hi())`,
 ["<a><b>hi</b></a>","<b><a>hi</a></b>","hi","<a>hi</a>"],
 "Stacked decorators apply bottom-up: `hi = a(b(hi))`. `b` wraps first, so `a` ends up outermost.");
Q('de',2,"When does the decorator function itself (`dec(f)`) run?",null,
 ["Once, at function-definition time (e.g. on import); only the returned wrapper runs on each call","On every call of the decorated function","Only when the program exits","Only the first time the function is called"],
 "Definition-time vs call-time is a classic interview point. Registration decorators rely on the definition-time behaviour.");
Q('de',3,"Which call fails for a function decorated with `@functools.lru_cache`?",null,
 ["`f([1, 2])` – a list argument","`f(3)`","`f('abc')`","`f((1, 2))`"],
 "The cache stores arguments in a dict, so all arguments must be hashable. Lists are not.");

/* ---------- CONTEXT MANAGERS ---------- */
Q('cm',1,"What is the main advantage of `with open(path) as f:` over calling `f = open(path)` yourself?",null,
 ["The file is closed automatically, even if an exception occurs","The file opens faster","The file is read into memory at once","It enables multithreaded reads"],
 "`with` guarantees `__exit__` runs, which closes the file.");
Q('cm',2,"Which two methods make an object a context manager?",null,
 ["`__enter__` and `__exit__`","`__open__` and `__close__`","`__start__` and `__stop__`","`__iter__` and `__next__`"],
 "`__exit__(self, exc_type, exc, tb)` receives exception details (all None if the block succeeded).");
Q('cm',2,"How does `@contextlib.contextmanager` work?",null,
 ["You write a generator with ONE yield: code before is setup, code after is teardown (use try/finally)","You write a class with `__enter__` only","It forks the process around the block","It wraps the block in a database transaction"],
 "The value yielded is bound by `as`. Wrap the `yield` in try/finally so teardown runs on exceptions.");
Q('cm',3,"What does it mean when `__exit__` returns a truthy value?",null,
 ["The exception raised in the block is suppressed","The exception is re-raised twice","The block is executed again","The program exits"],
 "Return True/False deliberately; returning None (the default) lets exceptions propagate.");
Q('cm',2,"What happens when this code runs and `d` has no key 'x'?",
`from contextlib import suppress
with suppress(KeyError):
    d['x']
print('after')`,
 ["Prints 'after' – the KeyError is silently ignored","Raises KeyError","Prints nothing","Prints 'after' and then raises KeyError"],
 "`suppress` swallows the listed exception types; execution resumes after the with block.");
Q('cm',3,"In the statement `with A() as a, B() as b:`, in what order are the `__exit__` methods called?",null,
 ["B first, then A (reverse order of entering)","A first, then B","Both at the same time","Undefined order"],
 "Context managers unwind like a stack (it is equivalent to nested with-statements).");

/* ---------- MULTITHREADING ---------- */
Q('mt',1,"In standard CPython, what does the GIL imply for threads?",null,
 ["Only one thread executes Python bytecode at a time, so pure-Python CPU-bound code gains no speed-up from threads","Threads cannot be created","Threads run on separate cores in parallel","Threads cannot do I/O"],
 "The GIL is released during blocking I/O and in many C extensions (NumPy, hashing…). Python 3.13+ also offers an optional free-threaded build, but the default build still has the GIL.");
Q('mt',2,"For which workload do threads help the most in CPython?",null,
 ["I/O-bound work such as network calls or disk reads","Pure-Python number crunching","Sorting a huge list in pure Python","Recursive Fibonacci"],
 "While one thread waits for I/O, others run. For CPU-bound work use multiprocessing (or native extensions).");
Q('mt',2,"Why can `counter += 1` run by many threads give a wrong total?",null,
 ["It is read-modify-write across several bytecodes, so threads can interleave and lose updates; protect it with a Lock","Integers are immutable so they cannot change","The GIL makes it fail with an exception","`+=` is not allowed on globals"],
 "The GIL does not make compound operations atomic. Use `threading.Lock` (or a thread-safe queue/atomic design).");
Q('mt',2,"In what order does `ThreadPoolExecutor.map(fn, items)` return the results?",null,
 ["The same order as `items` (use `as_completed` for completion order)","Completion order","Random order","Reverse order"],
 "`map` yields results in input order, blocking on each as needed. `as_completed(futures)` yields as they finish.");
Q('mt',2,"Which standard-library structure is designed for safe producer/consumer hand-off between threads?",null,
 ["`queue.Queue`","`list`","`collections.Counter`","`array.array`"],
 "`queue.Queue` does its own locking. (`multiprocessing.Queue` is the process-based counterpart.)");
Q('mt',3,"Thread 1 locks A then B; Thread 2 locks B then A. What can happen, and what is a standard remedy?",null,
 ["Deadlock; always acquire locks in a consistent global order (or use timeouts)","Starvation; add more threads","A race condition; remove the locks","Nothing, the GIL prevents it"],
 "Circular waiting on locks causes deadlock. Consistent ordering breaks the cycle.");

/* ---------- MULTIPROCESSING ---------- */
Q('mp',1,"Why does multiprocessing speed up CPU-bound Python code?",null,
 ["Each process has its own interpreter and GIL, so work runs truly in parallel on multiple cores","Processes share one GIL but switch faster","It compiles Python to machine code","It uses asyncio internally"],
 "Trade-off: higher start-up and memory cost, and data must be serialised between processes.");
Q('mp',2,"Why is the `if __name__ == '__main__':` guard essential around Process/Pool creation on Windows and macOS?",null,
 ["The 'spawn' start method re-imports the main module in each child; without the guard children would recursively start more processes","It makes the code run faster","It enables the GIL","It is only a style convention"],
 "With spawn, the child imports your script. Unguarded top-level process creation causes a RuntimeError or a fork bomb.");
Q('mp',2,"Why does `Pool().map(lambda x: x * 2, data)` fail?",null,
 ["Functions sent to workers are pickled, and lambdas cannot be pickled – use a top-level `def`","Pool.map doesn't accept functions","The lambda is too slow","Pools can only run built-ins"],
 "Arguments, results and the target function cross process boundaries via pickle. Define the function at module level.");
Q('mp',2,"A child process appends to a module-level list. What does the parent see?",null,
 ["The parent's list is unchanged – processes do not share memory","The appended item","An exception","The list is locked"],
 "Use `multiprocessing.Queue/Pipe`, `Value/Array`, `shared_memory` or a `Manager` to share data.");
Q('mp',2,"Which start method does Windows use for multiprocessing?",null,
 ["spawn","fork","forkserver","thread"],
 "Windows has no fork(). macOS also defaults to spawn; Linux historically defaulted to fork (newer Python versions are moving it to forkserver).");
Q('mp',3,"`pool.map(tiny_fn, range(10_000_000))` is slow due to overhead. What helps most?",null,
 ["Pass a larger `chunksize` so tasks are sent to workers in batches","Use more `import` statements","Convert the function to a lambda","Add `time.sleep(0)`"],
 "Each task otherwise costs a pickle + IPC round-trip. Chunking amortises it. Better still: vectorise or give each worker bigger units of work.");

/* ---------- LOGGING ---------- */
Q('lo',1,"With no logging configuration, what does `logging.info('hello')` do?",null,
 ["Prints nothing – the root logger's default level is WARNING","Prints 'hello'","Writes to a file called app.log","Raises an exception"],
 "Levels: DEBUG(10) < INFO(20) < WARNING(30) < ERROR(40) < CRITICAL(50). Call `logging.basicConfig(level=logging.INFO)` to see INFO.");
Q('lo',2,"Why use `logging.getLogger(__name__)` in each module?",null,
 ["Each module gets its own named logger in a hierarchy, so you can filter/route per package and see where a message came from","It disables the root logger","It is required to log at all","It makes logging asynchronous"],
 "Loggers form a dotted hierarchy (`app.db` is a child of `app`). Configure handlers once at the top, loggers everywhere else.");
Q('lo',2,"Why is `logger.info('User %s', user)` preferred over `logger.info(f'User {user}')`?",null,
 ["Formatting is deferred and skipped entirely if INFO is disabled","f-strings are invalid in logging calls","It makes messages longer","It writes to two handlers"],
 "Lazy %-style arguments avoid the string-building cost when the record would be discarded.");
Q('lo',2,"What does `logger.exception('Failed')` do?",null,
 ["Logs at ERROR level and appends the current traceback – call it from an except block","Raises an exception","Logs at CRITICAL and exits","Logs without a traceback"],
 "It is shorthand for `logger.error('Failed', exc_info=True)`.");
Q('lo',3,"Every log message is printed twice. What is a common cause?",null,
 ["A handler was added to both a child logger and the root logger, and the record propagates upward","The level is set to DEBUG","The file is rotated","basicConfig was called once"],
 "Records propagate to ancestors' handlers. Attach handlers at one level only, or set `logger.propagate = False`.");
Q('lo',2,"Which handler starts a new log file when the current file reaches a maximum size?",null,
 ["`RotatingFileHandler`","`StreamHandler`","`TimedRotatingFileHandler`","`NullHandler`"],
 "`TimedRotatingFileHandler` rotates by time (e.g. midnight), `RotatingFileHandler` by size (`maxBytes`, `backupCount`).");

/* ---------- EXCEPTION HANDLING ---------- */
Q('ex',1,"What is printed?",
`try:
    x = int('42')
except ValueError:
    print('bad')
else:
    print('ok')
finally:
    print('done')`,
 ["ok, then done","bad, then done","ok only","done only"],
 "`else` runs only if the try block raised nothing; `finally` always runs.");
Q('ex',2,"What happens here?",
`try:
    int('x')
except Exception:
    print('generic')
except ValueError:
    print('specific')`,
 ["Prints 'generic' – the first matching handler wins, so the ValueError handler is unreachable","Prints 'specific'","Prints both","SyntaxError"],
 "Order handlers from most specific to most general.");
Q('ex',2,"Why is a bare `except:` considered bad practice?",null,
 ["It also catches SystemExit and KeyboardInterrupt, hiding Ctrl+C and exit requests – prefer `except Exception`","It is a SyntaxError","It is slower","It cannot be combined with finally"],
 "KeyboardInterrupt and SystemExit derive from BaseException, not Exception.");
Q('ex',3,"What does `raise NewError('x') from err` do?",null,
 ["Sets `__cause__` so the traceback shows `err` as the direct cause","Suppresses err completely","Raises both exceptions at once","Re-raises err unchanged"],
 "`from None` hides the original context. A bare `raise` inside except re-raises the current exception with its traceback intact.");
Q('ex',2,"Which base class should custom exceptions normally inherit from?",null,
 ["`Exception`","`BaseException`","`object`","`RuntimeError` only"],
 "`class AppError(Exception): pass` – deriving from BaseException would make them bypass most `except Exception` handlers.");
Q('ex',3,"What does `f()` return?",
`def f():
    try:
        return 1
    finally:
        return 2`,
 ["2","1","None","It raises an error"],
 "A `return` in `finally` overrides the earlier return (and even swallows exceptions). Avoid it.");

/* ---------- PANDAS MERGE ---------- */
Q('pm',1,"What is the default join type of `pd.merge(a, b, on='id')`?",null,
 ["inner","left","outer","right"],
 "Default is `how='inner'`: only keys present in both frames.");
Q('pm',2,"By default, what does `DataFrame.join(other)` use to combine the two DataFrames?",null,
 ["Their indexes","A column named 'id'","The first column of each","Row position only, with no alignment"],
 "`join` is index-based (use `on=` for a column of the caller). `merge` is column-based by default.");
Q('pm',2,"The left table has `id` values [1, 1, 2] and the right table has [1, 1, 3]. How many rows does an inner merge on `id` return?",null,
 ["4","2","3","5"],
 "Key 1 appears twice on each side, giving 2 × 2 = 4 rows (a many-to-many merge). Keys 2 and 3 have no partner.");
Q('pm',2,"What does `indicator=True` add to the merge result?",null,
 ["A `_merge` column with values 'left_only', 'right_only' or 'both'","A row count","A hash of each row","An index level"],
 "Great for auditing a merge or for anti-joins: `df[df['_merge'] == 'left_only']`.");
Q('pm',3,"What does `pd.merge(a, b, on='id', validate='one_to_one')` do?",null,
 ["Raises MergeError if the keys are not unique in both frames","Drops duplicate keys silently","Converts keys to integers","Sorts both frames"],
 "`validate` guards against accidental row explosions from duplicate keys. Options: one_to_one, one_to_many, many_to_one, many_to_many.");
Q('pm',3,"How does `pd.merge` treat NaN keys on both sides?",null,
 ["NaN keys match each other (unlike SQL NULL)","NaN keys never match","It raises an error","NaN rows are dropped first"],
 "pandas treats NaN == NaN for merging purposes. Drop or fill missing keys first if that is not what you want.");

/* ---------- PANDAS GROUPBY ---------- */
Q('pg',1,"What does `df.groupby('dept')['salary'].mean()` return?",null,
 ["A Series of mean salary indexed by dept","A DataFrame with every column","A single number","A GroupBy object only"],
 "Selecting one column then aggregating gives a Series whose index is the group key.");
Q('pg',2,"What columns does this result have?",
`df.groupby('dept').agg(
    total=('salary', 'sum'),
    n=('salary', 'count'))`,
 ["`total` and `n` (indexed by dept)","`salary` only","`sum` and `count`","`dept`, `total` and `n`"],
 "Named aggregation `new_name=(column, func)` produces clean, flat column names.");
Q('pg',2,"How do `count()` and `size()` differ in a groupby?",null,
 ["`count` ignores NaN per column; `size` counts all rows in each group","`size` ignores NaN; `count` does not","They are identical","`count` returns a DataFrame; `size` raises"],
 "`size` = number of rows. `count` = number of non-null values per column.");
Q('pg',2,"What is the key difference between `groupby().agg('sum')` and `groupby().transform('sum')`?",null,
 ["`agg` returns one row per group; `transform` returns a result aligned to the original rows (same length)","`transform` is slower and wrong","`agg` keeps all rows","They return identical shapes"],
 "Use `transform` for things like `df['pct'] = df['sales'] / df.groupby('region')['sales'].transform('sum')`.");
Q('pg',3,"By default, what happens to rows whose group key is NaN?",null,
 ["They are dropped from the groups; use `dropna=False` to keep them","They form a group called 'NaN' automatically","They raise ValueError","They are filled with 0"],
 "`dropna=True` is the default for groupby keys (since pandas 1.1 you can change it).");
Q('pg',2,"What does `groupby('dept', as_index=False)` change?",null,
 ["The group keys stay as regular columns instead of becoming the index","It disables sorting","It returns a Series","It ignores dept"],
 "Equivalent to calling `.reset_index()` after the aggregation.");

/* ---------- PANDAS WINDOW ---------- */
Q('pw',1,"What does `s.rolling(3).mean()` return for the first two positions?",null,
 ["NaN – the default `min_periods` equals the window size","The mean of available values","0","The first value"],
 "A full window of 3 values is needed unless you set `min_periods`.");
Q('pw',2,"What does `min_periods=1` do in `s.rolling(3, min_periods=1).mean()`?",null,
 ["Allows partial windows so the first rows get a value","Sets the window to 1","Requires 1 NaN","Drops incomplete rows"],
 "The first row uses a window of 1, the second a window of 2, then full windows.");
Q('pw',2,"What does `s.expanding().mean()` compute?",null,
 ["The mean of all values from the start up to the current row","A 2-row rolling mean","The overall mean repeated on each row","The mean of the next rows"],
 "`expanding` is a growing window anchored at the start (like a running aggregate).");
Q('pw',2,"What is the pandas equivalent of SQL's `LAG(x, 1)` within each group?",null,
 ["`df.groupby('g')['x'].shift(1)`","`df.groupby('g')['x'].diff(0)`","`df['x'].rolling(1)`","`df['x'].cumsum()`"],
 "`shift(n)` moves values down by n rows (`shift(-n)` ≈ LEAD). `diff()` is the current minus the previous.");
Q('pw',3,"How do you compute a 7-day rolling sum on irregularly spaced timestamps?",null,
 ["Use a datetime index (or `on='date'`) and `rolling('7D')` – a time-based window","`rolling(7)` always works","`expanding(7)`","`resample(7)` with no frequency"],
 "A fixed integer window counts ROWS; an offset string like '7D' counts TIME. The datetime column must be monotonic.");
Q('pw',3,"`df.groupby('g')['x'].rolling(3).mean()` returns a result with an extra index level. How do you align it back to `df`?",null,
 ["`.reset_index(level=0, drop=True)` (then assign), or use `groupby().transform(lambda s: s.rolling(3).mean())`","It aligns automatically","Call `.sort_values()`","Convert it to a list"],
 "The group key becomes the outer index level of the result, so drop it before assigning to a column.");

/* ---------- PANDAS PIVOT ---------- */
Q('pp',2,"`df.pivot(index='a', columns='b', values='v')` raises 'Index contains duplicate entries, cannot reshape'. How do you fix it?",null,
 ["Use `pivot_table` with an aggfunc, or de-duplicate first","Add `inplace=True`","Convert to float","Use `sort_index()`"],
 "`pivot` only reshapes and needs unique (index, columns) pairs. `pivot_table` aggregates duplicates.");
Q('pp',2,"What is the default `aggfunc` of `pivot_table`?",null,
 ["`'mean'`","`'sum'`","`'count'`","`'first'`"],
 "Easy to miss: if you want totals, pass `aggfunc='sum'`.");
Q('pp',2,"What does `margins=True` add to a pivot table?",null,
 ["A row and column of totals labelled 'All'","A border around the table","A column for NaN counts","A footnote string"],
 "Change the label with `margins_name='Total'`.");
Q('pp',2,"What is the main purpose of `pd.crosstab(df.a, df.b)`?",null,
 ["Count how often each combination of two categorical columns occurs","Join two DataFrames","Melt a table","Cross-validate a model"],
 "It is a frequency table; add `normalize=True` for proportions or `values=`/`aggfunc=` for other aggregations.");
Q('pp',3,"What does `df.groupby(['a', 'b'])['v'].sum().unstack()` do?",null,
 ["Moves the inner index level (b) into columns, i.e. builds a pivot table of sums","Removes duplicate rows","Flattens the DataFrame into a list","Sorts by b"],
 "`unstack` is index-level → columns; `stack` is the reverse. Missing combinations become NaN.");
Q('pp',1,"A (row, column) combination has no data in a pivot table. What appears, and how do you replace it?",null,
 ["NaN; pass `fill_value=0` (or call `.fillna(0)`)","An empty string; pass `na=''`","An error is raised","0 automatically"],
 "`pivot_table(..., fill_value=0)` fills the gaps after aggregation.");

/* ---------- PANDAS MELT ---------- */
Q('pme',1,"What does `pd.melt` do?",null,
 ["Unpivots a wide table into long format (columns → rows)","Joins two tables","Computes rolling means","Removes NaN rows"],
 "The opposite of pivot: several value columns become `variable`/`value` pairs.");
Q('pme',2,"In `pd.melt(df, id_vars=['id'], value_vars=['q1', 'q2'])`, what do the two arguments mean?",null,
 ["`id_vars` stay as identifier columns; `value_vars` are the columns to unpivot","`id_vars` are dropped; `value_vars` are kept","Both are index labels","`value_vars` are sorted"],
 "If `value_vars` is omitted, all columns not in `id_vars` are melted.");
Q('pme',2,"What are the default names of the two new columns that `melt` creates?",null,
 ["`variable` and `value`","`key` and `val`","`column` and `data`","`name` and `amount`"],
 "Override with `var_name=` and `value_name=`.");
Q('pme',2,"A DataFrame has 100 rows, 1 id column and 3 value columns. How many rows after melting the 3 value columns?",null,
 ["300","100","103","400"],
 "Each original row becomes one row per melted column: 100 × 3 = 300.");
Q('pme',3,"How do you convert columns like `sales2023`, `sales2024` into rows with a `year` column?",null,
 ["`pd.wide_to_long(df, stubnames='sales', i='id', j='year')`","`df.pivot('sales')`","`df.stack(0)` only","`pd.crosstab`"],
 "`wide_to_long` splits a stub name and a suffix. `melt` + string splitting also works.");
Q('pme',2,"Does `melt` drop rows whose value is NaN?",null,
 ["No – NaN values are kept as rows; chain `.dropna(subset=['value'])` if you want them gone","Yes, always","Only for numeric columns","Only if `dropna=True` was given to melt"],
 "Unlike SQL Server's UNPIVOT, pandas melt keeps missing values.");

/* ---------- PANDAS APPLY ---------- */
Q('pa',1,"What does `df.apply(f, axis=1)` do?",null,
 ["Calls `f` once per ROW (each passed as a Series)","Calls `f` once per column","Calls `f` on every cell","Calls `f` once on the whole frame"],
 "Default `axis=0` passes each COLUMN to the function.");
Q('pa',2,"`s.map({'a': 1, 'b': 2})` is applied to a Series containing 'a' and 'c'. What is the result?",null,
 ["[1, NaN]","[1, 'c']","KeyError","[1, 0]"],
 "Values missing from the mapping dict become NaN. (Use `s.replace(dict)` to keep unmatched values.)");
Q('pa',2,"In pandas 2.1+, which method applies a function to every element of a whole DataFrame?",null,
 ["`DataFrame.map(func)` (`applymap` is deprecated)","`DataFrame.applymap(func)` is the new recommended way","`DataFrame.each(func)`","`DataFrame.transform_all(func)`"],
 "`DataFrame.map` replaced `applymap` in 2.1.");
Q('pa',3,"Why is `df.apply(func, axis=1)` often slow?",null,
 ["It runs a Python-level function once per row (building a Series each time) instead of using vectorised C loops","It copies the data to disk","It uses a single bit per value","It locks the DataFrame"],
 "Prefer vectorised arithmetic, `np.where`/`np.select`, `.str`/`.dt` accessors or `merge` before reaching for row-wise apply.");
Q('pa',3,"What does `result_type='expand'` do in `df.apply(lambda r: (r.a + r.b, r.a - r.b), axis=1, result_type='expand')`?",null,
 ["List-like results are expanded into separate columns","Each row is expanded into many rows","The index is expanded","The function is applied twice"],
 "Without it you get a Series of tuples.");
Q('pa',3,"What does `raw=True` do in `df.apply(f, raw=True)`?",null,
 ["Passes plain NumPy ndarrays to `f` instead of Series, which is usually faster","Returns the raw bytes","Skips NaN rows","Disables type checking of the result"],
 "Fine when `f` doesn't need the index/labels.");

/* ---------- PANDAS VECTORIZATION ---------- */
Q('pv',1,"What does \"vectorised\" mean in pandas/NumPy?",null,
 ["An operation applied to a whole array at once in compiled code instead of an explicit Python loop","A function written with lambda","Using multiple threads automatically","Storing data in vectors on disk"],
 "e.g. `df['c'] = df['a'] + df['b']`.");
Q('pv',2,"What is the fastest way to create column c as the sum of columns a and b?",null,
 ["`df['c'] = df['a'] + df['b']`","`df['c'] = df.apply(lambda r: r['a'] + r['b'], axis=1)`","A `for` loop with `iterrows()`","A loop with `df.at[i, 'c'] = ...`"],
 "Column arithmetic runs in C over contiguous memory. The row-wise options are often 100× slower or worse.");
Q('pv',2,"Which of these is the vectorised replacement for `apply(lambda x: 'pos' if x > 0 else 'neg')` on a column?",null,
 ["`np.where(df['x'] > 0, 'pos', 'neg')`","`df['x'].iterrows()`","`df['x'].apply(print)`","`str(df['x'])`"],
 "`np.where(cond, a, b)` is the vector version of if/else.");
Q('pv',2,"When you have SEVERAL conditions, which function maps them to values and also supports a default?",null,
 ["`np.select(conditions, choices, default)`","`np.zip`","`np.merge`","`np.apply`"],
 "Conditions are checked in order; the first True wins.");
Q('pv',3,"What does `df[(df.a > 1) and (df.b < 5)]` raise, and what is the fix?",null,
 ["ValueError: truth value of a Series is ambiguous – use `&` with parentheses","KeyError – use `.loc`","TypeError – cast to int","Nothing, it works"],
 "Python's `and`/`or`/`not` need a single bool. Use element-wise `&`, `|`, `~` and parenthesise each comparison.");
Q('pv',1,"Which expression extracts the year from a datetime column without a loop?",null,
 ["`df['d'].dt.year`","`df['d'].year()`","`df['d'].str.year`","`year(df['d'])`"],
 "The `.dt` accessor exposes vectorised datetime properties and methods.");

/* ---------- PANDAS PERFORMANCE ---------- */
Q('po',1,"You only need 3 of 80 columns from a huge CSV. How do you cut load time and memory?",null,
 ["`pd.read_csv(path, usecols=[...])`, ideally with explicit `dtype=`","Read everything, then `del` columns","Use `df.head()`","Use `iterrows()`"],
 "Don't load what you don't need. Explicit dtypes also skip type inference.");
Q('po',2,"Why convert a low-cardinality string column (e.g. country) to `category` dtype?",null,
 ["Stores integer codes plus one copy of each label – less memory and faster groupby/merge","It sorts the column alphabetically","It makes the column immutable","It encrypts values"],
 "`df['country'] = df['country'].astype('category')` often shrinks memory dramatically.");
Q('po',2,"Why use `df.memory_usage(deep=True)`?",null,
 ["It includes the real memory of Python objects (e.g. strings) in object columns, not just the pointers","It deletes unused memory","It memory-maps the file","It reports CPU usage"],
 "Without `deep=True` object columns are badly under-reported.");
Q('po',2,"How do you process a CSV that is larger than RAM?",null,
 ["`pd.read_csv(path, chunksize=n)` and process each chunk from the iterator","Use `df.compress()`","Increase `pd.options.display.max_rows`","It is impossible with pandas"],
 "With `chunksize`, `read_csv` returns an iterator of DataFrames. Aggregate each chunk and combine the partial results. Alternatively use Parquet, Dask, Polars or DuckDB.");
Q('po',3,"Why is appending a row to a DataFrame inside a loop (`df = pd.concat([df, new_row])`) a performance trap?",null,
 ["Each call copies the entire frame, giving O(n²) work – collect rows in a list and build/concat once","concat is unsafe in loops","It changes dtypes to object","It disables the index"],
 "Build a list of dicts/frames, then `pd.DataFrame(rows)` or one `pd.concat(frames)`.");
Q('po',2,"Which file format typically loads fastest and preserves dtypes (compared with CSV)?",null,
 ["Parquet (columnar, compressed, typed)","CSV","TXT","JSON lines"],
 "Parquet also lets you read only the columns you need. `df.to_parquet()` needs pyarrow or fastparquet.");

/* ---------- MORE QUESTIONS ---------- */
Q('li',1,"What does this print?",`a = [3, 1, 2]
b = a.sort()
print(b)`,
 ["None","[1, 2, 3]","[3, 1, 2]","An error"],
 "`list.sort()` sorts in place and returns None; `sorted(a)` returns a new list.");
Q('li',2,"What does this print?",`grid = [[0] * 2] * 2
grid[0][0] = 1
print(grid)`,
 ["[[1, 0], [1, 0]]","[[1, 0], [0, 0]]","[[1, 1], [0, 0]]","[[0, 0], [0, 0]]"],
 "Both rows reference the same inner list. Use `[[0]*2 for _ in range(2)]`.");
Q('tu',1,"Are tuples mutable?",null,
 ["No, their items cannot be reassigned","Yes, like lists","Only the first item","Only in loops"],
 "A tuple can still contain a mutable object whose contents change.");
Q('tu',2,"What does this print?",`a, *b = (1, 2, 3, 4)
print(b)`,
 ["[2, 3, 4]","(2, 3, 4)","4","An error"],
 "The starred target always collects into a list.");
Q('di',1,"What does `len({'x': 1, 'x': 2})` return?",null,
 ["1","2","0","An error"],
 "Duplicate keys are collapsed; the last value wins.");
Q('di',2,"What happens here?",`d = {'a': 1, 'b': 2}
for k in d:
    del d[k]`,
 ["RuntimeError: dictionary changed size during iteration","The dict is emptied","Only 'a' is deleted silently","KeyError"],
 "Iterate over `list(d)` if you need to delete while looping.");
Q('se',1,"Which expression creates an empty set?",null,
 ["`set()`","`{}`","`[]`","`()`"],
 "`{}` is an empty dict.");
Q('se',2,"What is the average time complexity of `x in s` for a set?",null,
 ["O(1)","O(n)","O(log n)","O(n log n)"],
 "Sets are hash tables; lists need O(n) for membership.");
Q('la',1,"Which of these is a common use of a lambda?",null,
 ["As a short key function, for example in `sorted`","Defining classes","Importing modules","Handling exceptions"],
 "For example `sorted(users, key=lambda u: u.age)`.");
Q('la',2,"What does this print?",`pairs = [(1, 'b'), (2, 'a')]
print(sorted(pairs, key=lambda p: p[1]))`,
 ["[(2, 'a'), (1, 'b')]","[(1, 'b'), (2, 'a')]","['a', 'b']","[1, 2]"],
 "Sorting is by the second element of each tuple.");
Q('ge',1,"Which keyword makes a function a generator?",null,
 ["`yield`","`return`","`async`","`lambda`"],
 "Values are produced lazily, one at a time.");
Q('ge',2,"What does this print?",`g = (x for x in [1, 2, 3])
print(sum(g), sum(g))`,
 ["6 0","6 6","0 0","An error"],
 "A generator can be consumed only once.");
Q('it',1,"Which built-in gets an iterator from a list?",null,
 ["`iter()`","`next()`","`range()`","`list()`"],
 "`next()` then pulls items from the iterator.");
Q('it',2,"What does `list(zip([1, 2, 3], 'ab'))` return?",null,
 ["[(1, 'a'), (2, 'b')]","[(1, 'a'), (2, 'b'), (3, None)]","An error","[1, 'a', 2, 'b', 3]"],
 "`zip` stops at the shortest input; use `strict=True` to raise instead.");
Q('de',1,"What is a decorator?",null,
 ["A callable that takes a function or class and returns a replacement or enhanced version","A comment style","A type of loop","A package manager"],
 "Applied with the `@` syntax.");
Q('de',3,"In what order are stacked decorators applied?",`@a
@b
def f(): pass`,
 ["b first, then a: `f = a(b(f))`","a first, then b: `f = b(a(f))`","Both at once","Only a is applied"],
 "Application is bottom-up.");
Q('cm',1,"Which statement is used with a context manager?",null,
 ["`with`","`using`","`try` only","`defer`"],
 "It guarantees cleanup even if an exception occurs.");
Q('cm',2,"What does `contextlib.suppress(FileNotFoundError)` do?",null,
 ["Silently ignores that exception raised inside the block","Raises it twice","Logs it and exits","Creates the missing file"],
 "Execution continues after the with block.");
Q('mt',1,"Which module provides threads in the standard library?",null,
 ["`threading`","`thread_pool_only`","`parallel`","`fibers`"],
 "`concurrent.futures` offers a higher-level pool.");
Q('mt',2,"How do you protect a shared counter from race conditions?",null,
 ["Use a `threading.Lock` around the update","Call `time.sleep(0)`","Use more threads","Declare it `const`"],
 "`with lock:` acquires and releases safely.");
Q('mp',1,"Do processes share ordinary Python variables by default?",null,
 ["No, each process has its own memory","Yes, always","Only integers","Only strings"],
 "Use queues, pipes or shared memory to communicate.");
Q('mp',2,"Which `concurrent.futures` class runs work in separate processes?",null,
 ["`ProcessPoolExecutor`","`ThreadPoolExecutor`","`AsyncExecutor`","`ForkFuture`"],
 "It has the same interface as the thread pool.");
Q('lo',1,"What is the default level of the root logger?",null,
 ["WARNING","DEBUG","INFO","CRITICAL"],
 "So debug and info messages are hidden until configured.");
Q('lo',2,"Which call configures basic logging to show INFO messages?",null,
 ["`logging.basicConfig(level=logging.INFO)`","`logging.show('info')`","`logging.INFO = True`","`print.logging(INFO)`"],
 "Call it once at application start.");
Q('ex',1,"When does a `finally` block run?",null,
 ["Whether or not an exception occurred","Only after an exception","Only when nothing failed","Never after `return`"],
 "It runs even if the try block returns.");
Q('ex',2,"When does the `else` clause of a `try` statement run?",null,
 ["When the try block completed without raising","When an exception was caught","Always","When finally is missing"],
 "It keeps the protected block small.");
Q('pm',1,"Which `how` value keeps all rows from both DataFrames?",null,
 ["`outer`","`inner`","`left`","`cross_only`"],
 "Unmatched positions become NaN.");
Q('pm',2,"Which argument merges on columns with different names?",null,
 ["`left_on` and `right_on`","`on_left_right`","`columns`","`keys_diff`"],
 "`pd.merge(a, b, left_on='user_id', right_on='id')`.");
Q('pg',1,"Which method computes several aggregations at once?",null,
 ["`agg`","`melt`","`pivot`","`astype`"],
 "For example `df.groupby('g').x.agg(['min', 'max'])`.");
Q('pg',2,"What does this produce?",`df.groupby('dept').agg(total=('salary', 'sum'))`,
 ["One row per dept with a column named total","A column named salary_sum","A single number","An error: invalid syntax"],
 "This is named aggregation.");
Q('pw',1,"What does `s.shift(1)` do?",null,
 ["Moves values down one position, leaving NaN first","Adds 1 to each value","Removes the first value","Sorts the Series"],
 "Useful for comparing each row with the previous one.");
Q('pw',2,"Which expression gives a running total within each group?",null,
 ["`df.groupby('g')['x'].cumsum()`","`df['x'].sum()`","`df.groupby('g')['x'].sum()`","`df['x'].rolling('g')`"],
 "`cumsum` keeps one output row per input row.");
Q('pp',1,"Which function reshapes long data into a summary table with aggregation?",null,
 ["`pivot_table`","`melt`","`concat`","`dropna`"],
 "`pivot` does not aggregate; `pivot_table` does.");
Q('pp',2,"What does `fill_value=0` do in `pivot_table`?",null,
 ["Replaces missing combinations in the result with 0","Drops rows with zero","Fills the source data only","Sets the aggregation to count"],
 "It avoids NaN holes in the output.");
Q('pme',1,"Melt is roughly the opposite of which operation?",null,
 ["Pivot","Merge","Sort","GroupBy"],
 "Melt goes wide to long; pivot goes long to wide.");
Q('pme',2,"Which argument names the column that holds the former column headers?",null,
 ["`var_name`","`value_name`","`id_name`","`header`"],
 "`value_name` names the column of values.");
Q('pa',1,"What does `df['x'].apply(len)` do?",null,
 ["Calls `len` on each value of the column and returns a Series","Returns the number of rows in the column","Drops empty values","Sorts the column by length"],
 "`Series.apply` works element by element.");
Q('pa',2,"With `df.apply(sum)` and the default axis, what is summed?",null,
 ["Each column","Each row","Every cell into one number","Only the index"],
 "`axis=0` passes each column to the function.");
Q('pv',1,"Which of these is the vectorised way to double a column?",null,
 ["`df['x'] * 2`","`[v * 2 for v in df['x']]`","`df['x'].apply(lambda v: v * 2)`","`for i in df.index: df.x[i] *= 2`"],
 "Array operations run in compiled code.");
Q('pv',2,"Which accessor applies vectorised string methods to a Series?",null,
 ["`.str`","`.text`","`.string_ops`","`.s`"],
 "For example `df['name'].str.upper()`.");
Q('po',1,"Which `read_csv` argument reads only the first n rows?",null,
 ["`nrows`","`limit`","`head`","`top`"],
 "Handy for exploring a large file.");
Q('po',2,"How can you reduce memory for an integer column with small values?",null,
 ["Downcast it to a smaller dtype such as int8 or int16","Convert it to object","Convert it to string","Duplicate the column"],
 "`pd.to_numeric(s, downcast='integer')` picks a suitable size.");

const CFG={
 key:'pyquiz.v1',hue:212,icon:'🐍',
 title:`Python &amp; Pandas Knowledge Test &amp; Rating`,
 copy:`Python knowledge test`,
 expert:'You handle the tricky edge cases. Time to mentor others or dig into CPython and pandas internals.',
 foot:`Questions are original and written around concepts covered in the free docs/tutorials linked per topic (official Python docs, the pandas user guide, PEPs, W3Schools, NumPy docs…). Questions assume Python 3.9+ and pandas 2.x unless stated.`,
 note:`Tip: for code-output questions, work out the answer on paper first, then verify by running the snippet in <a href="https://pythontutor.com/" target="_blank" rel="noopener">Python Tutor</a> or a Colab notebook.`
};

/* ============================================================
   HANDS-ON LABS
   ============================================================ */
const HANDS=[
 BLANK('li',1,"Complete the list comprehension so that it returns the squares of the even numbers.",
`nums = [1, 2, 3, 4]
result = [___ for x in nums ___ x % 2 == 0]
print(result)  # [4, 16]`,
 [['x*x','x**2','pow(x,2)'],['if']],"The expression comes first, then the loop, then the filter."),
 BUG('li',2,"The second call should print ['b'] but prints ['a', 'b']. Click the faulty line.",
 ["def add_item(item, bag=[]):","    bag.append(item)","    return bag","","print(add_item('a'))","print(add_item('b'))"],0,"def add_item(item, bag=None):\n    bag = [] if bag is None else bag",
 "A default value is created once, when the function is defined."),
 ORDER('de',2,"Arrange the lines to write a logging decorator.",
 ["import functools","def log_calls(func):","    @functools.wraps(func)","    def wrapper(*args, **kwargs):","        print('calling', func.__name__)","        return func(*args, **kwargs)","    return wrapper"],
 "The decorator returns the wrapper, and `wraps` keeps the original name."),
 BLANK('ge',1,"Complete the code to make this function a generator and collect its values.",
`def countdown(n):
    while n > 0:
        ___ n
        n -= 1

print(___(countdown(3)))  # [3, 2, 1]`,
 [['yield'],['list']],"`yield` produces one value and pauses the function."),
 BLANK('pg',2,"Complete the code to calculate the average salary for each department.",
`result = df.___('dept')['salary'].___()`,
 [['groupby'],['mean']],"Split by department, then aggregate each group."),
 BLANK('pm',1,"Complete the merge so that every order is kept, even when the user is unknown.",
`joined = pd.merge(orders, users, on='user_id', how='___')`,
 [['left']],"A left merge keeps all rows of the first frame."),
 BUG('ex',1,"Which line silently hides every possible error?",
 ["def read_config(path):","    try:","        with open(path) as f:","            return json.load(f)","    except:","        pass"],4,"    except (FileNotFoundError, json.JSONDecodeError):\n        logger.exception('bad config'); raise",
 "A bare except also catches Ctrl+C and programming mistakes."),
 ORDER('cm',3,"Arrange the lines to write a context manager that times a block of code.",
 ["import time, contextlib","@contextlib.contextmanager","def timer(label):","    start = time.perf_counter()","    try:","        yield","    finally:","        print(label, time.perf_counter() - start)"],
 "`finally` guarantees the timing prints even if the block raises."),
 BLANK('pv',2,"Complete the code to label each row without using a loop.",
`df['grade'] = np.___(df['score'] >= 50, 'pass', 'fail')`,
 [['where']],"`np.where` chooses element by element.")
];

registerSubject({id:'python',cfg:CFG,topics:TOPICS,practice:PRACTICE,bank:BANK,hands:HANDS});
})();

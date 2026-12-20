---
comments: true
title: Haskell Basics #4 on FPComplete
date: '2013-04-25T02:36+11:00'
originalUrl: http://blog.bguiz.com/post/48833558022/haskell-basics-4-on-fpcomplete
permalink: /post/48833558022/haskell-basics-4-on-fpcomplete/
tags: [haskell, beginner, tutorial, functional programming, blog]
metaDesc: "Announces lesson four of the Haskell Basics series on FP Complete, covering list comprehensions and a FizzBuzz solution using tail recursion."
---

<p>The fourth installment in my <a href="https://www.fpcomplete.com/user/bguiz?" target="_blank">Haskell Basics series</a> is now available on FP complete.</p>
<blockquote>
<h3><a href="https://www.fpcomplete.com/user/bguiz/haskell-basics-4" target="_blank">Haskell Basics #4</a></h3>
<p>List comprehension, &amp; FizzBuzz</p>
</blockquote>
<p>FizzBuzz using <a href="http://c2.com/cgi/wiki?TailRecursion" target="_blank">tail-order recursion</a>?</p>
<p>You betcha!</p>
<blockquote>
<div>
<pre><span class="cm-variable">m</span> <span class="cm-keyword">=</span> [ <span class="cm-variable">x</span> <span class="cm-variable">|</span> <span class="cm-variable">x</span> <span class="cm-keyword">&lt;-</span> [<span class="cm-number">1.</span><span class="cm-builtin">.</span><span class="cm-number">100</span>], <span class="cm-variable">x</span> `<span class="cm-builtin">mod</span>` <span class="cm-number">2</span> <span class="cm-builtin">==</span> <span class="cm-number">1</span>]</pre>
<pre><span class="cm-variable">main</span> <span class="cm-keyword">=</span> <span class="cm-builtin">print</span> <span class="cm-builtin">$</span> <span class="cm-variable">m</span></pre>
</div>
</blockquote>
<p>Your feedback is most welcome - <a href="http://bguiz.com/ask" title="Ask Brendan Graetz anything" target="_blank">Ask</a>/<a href="http://bguiz.com/submit" title="Submit to Brendan Graetz" target="_blank">Submit</a>.</p>
<p><a class="tumblr_blog" href="http://bguiz.com/post/45267918506/haskell-basics-3-on-fpcomplete" target="_blank">bguiz</a>:</p>
<blockquote>
<blockquote>
<p>I have begun creating a series of tutorials, targeted at people new to Haskell, but not necessarily new to programming.</p>
<p>You can find them here:</p>
<p><a href="https://www.fpcomplete.com/user/bguiz?" target="_blank">Brendan Graetz’s School of Haskell content on FPComplete</a></p>
<blockquote>
<h3><a href="https://www.fpcomplete.com/user/bguiz/haskell-basics-1" target="_blank">Haskell Basics #1</a></h3>
<p>Arithmetic, Boolean logic, &amp; Functions</p>
<h3><a href="https://www.fpcomplete.com/user/bguiz/haskell-basics-2" target="_blank">Haskell Basics #2</a></h3>
<p>Chaining function calls, Baked in function, &amp; Conditionals</p>
</blockquote>
<p>Enjoy!</p>
<p>Any feedback is welcome - ping via <a href="http://bguiz.com/ask" title="Ask Brendan Graetz anything" target="_blank">Ask</a> or <a href="http://bguiz.com/submit" title="Submit to Brendan Graetz" target="_blank">Submit</a>.</p>

</blockquote>
<blockquote>
<p>The third installment in my series is now available.</p>
<blockquote>
<h3><a href="https://www.fpcomplete.com/user/bguiz/haskell-basics-4" target="_blank">Haskell Basics #3</a></h3>
<p>Tuples &amp; Lists</p>
</blockquote>
<p>In creating this lesson, I have learnt and incorporated some of the more advanced features of <a href="https://www.fpcomplete.com/school/how-to-use-the-school-of-haskell/soh-markdown" target="_blank">School-of-Haskell Markdown</a> syntax. This one is more interactive, and consequently more engaging - I hope!</p>
</blockquote>

</blockquote>
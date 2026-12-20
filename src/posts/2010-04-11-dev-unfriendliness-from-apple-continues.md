---
comments: true
title: Dev-unfriendliness from Apple continues
date: '2010-04-11T11:59+11:00'
originalUrl: http://brendangraetz.wordpress.com/2010/04/11/dev-unfriendliness-from-apple-continues/
permalink: /2010/04/11/dev-unfriendliness-from-apple-continues/
tags: [apple, developer, iphone, news, sdk]
metaDesc: "An opinion on Apple’s 2010 iPhone SDK clause limiting apps to Objective-C, C, C++ and JavaScript, and why restricting programming languages is anti-developer."
---

<p>Read this rant by Lee Brimelow (Adobe), on why he is <a href="http://theflashblog.com/?p=1888">angry that Apple has restricted the programming languages that are available of the new iPhone SDK</a>. Now as much as I dislike Adobe&#8217;s PDF reader and flash player for being so slow and memory inefficient on Linux, I am inclined to agree with him.</p>
<p>IMHO so long as a compiler (or interpreter, or virtual machine) can be written for the language on a platform, there is no reason at all to disallow programs written in that language to run. Worse still, having the other languages available on the earlier versions of the platform, and then taking them away is about as anti-developer as it gets.</p>
<blockquote><p>3.3.1 … Applications must be originally written in Objective-C, C, C++, or JavaScript as executed by the iPhone OS WebKit engine, and only code written in C, C++, and Objective-C may compile and directly link against the Documented APIs (e.g., Applications that link to Documented APIs through an intermediary translation or compatibility layer or tool are prohibited).</p></blockquote>
<p>Now Apple has previously taken a lot of flak for its black-box-esque iPhone app store, with its sometimes arbitrary <a href="http://www.infoworld.com/d/mobilize/iphone-app-store-roulette-tale-rejection-773">app</a> <a href="http://lifehacker.com/5324724/bad-apple-an-argument-against-buying-an-iphone">rejection</a> <a href="http://www.infoworld.com/d/mobilize/21-apps-apple-doesnt-want-your-iphone-969&amp;current=3&amp;last=2#slideshowTop">policies</a>; however they could still claim “quality control” and be somewhat believable. With this new move however, there is no denying that they are just being plain developer unfriendly – Lee puts it best: “has no rational defense other than wanting tyrannical control over developers.”</p>
<p>I have no personal interest in this, as I do not develop for the iPhone; and after this, I do not think it is something I see myself getting into in the future either.</p>
<hr />
<h3>Update</h3>
<p><a href="http://www.knowing.net/index.php/about/">Larry O&#8217;brien</a> and <a href="http://joeberkovitz.com/blog/about-2/">joeberkovitz</a> have must-read opinions on the matter. Larry notes that, reading between the lines, this effectively <a href="http://www.knowing.net/index.php/2010/04/09/" title="The Absurdity of Apples New iPhone Restrictions" target="_blank">means that code generation is disallowed</a>. Joeberkovitz points out the interesting <a href="http://joeberkovitz.com/blog/2010/04/08/apple-takes-stance-on-consciousness/" title="Apple Dev Program takes stand on nature of consciousness" target="_blank">implications of the phrase &#8220;originally written&#8221;</a> (in a particular programming language), and how it is fundamentally flawed.</p>

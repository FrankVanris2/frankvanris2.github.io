/**
 * Articles, newest first.
 *
 * Each article opens on its own page (/articles/<slug>), so to add one you only
 * add an object here:
 *
 *   id          unique number (highest + 1)
 *   title       shown as the page heading; the URL slug is derived from it
 *   date        display text, e.g. "December 12, 2026"
 *   image       filename inside /public, or null
 *   content     MARKDOWN string: **bold**, *italic*, ## headings, - lists, [links](url).
 *               Don't repeat the title as a "# heading". The first paragraph
 *               doubles as the preview text on the article cards.
 *   references  (optional) [{ title, url }] shown as a numbered list at the end
 *   slug        (optional) override the URL slug derived from the title
 */
export const articles = [
    {
        id: 3,
        title: "The Future Is Already Here: How AI Agents Are Changing Software Development",
        date: "December 12, 2026",
        image: "agent_development.png",
        content: `
*My experience transitioning from traditional software development to agent-driven development, and why security, responsibility, and adaptability matter more than ever.*

Man, time flies by quite fast. And usually, when that happens, I never really take the time to look back at everything that has happened over the past few months. But things are changing in this world, particularly in technology, and there are a few things I would like to address as a developer.

For the past year, technology has pushed us to change how we approach software development as a whole. I remember consistently looking through documentation, asking questions on forums, and searching for answers whenever I encountered a problem at work. I remember asking my mentors countless questions about how to create a Bicep file to deploy an Azure Function for an integration I was developing at the time. Those experiences were part of what made me a developer. You encountered a problem, researched it, asked questions, experimented, and eventually figured out how to solve it.

But on July 5, 2026, everything changed for me. That was when I first had the opportunity to work with Claude Sonnet 5. Developing with AI agents has shown me the true capabilities of what we, as developers, can now accomplish. But it has also exposed me to the risks that come with giving increasingly capable systems more control over our development environments. And honestly, I think we need to talk about both.

What makes agent-driven development particularly interesting to me is that we're no longer simply asking an LLM to generate an answer. We're giving it tools, context, and responsibilities that allow it to participate directly in the development process.

## Let's Start From the Beginning, Shall We?

As an undergraduate at Bellevue College, I naturally experimented with tools such as GitHub Copilot, ChatGPT, Gemini, and DeepSeek. I primarily used these large language models (LLMs) to ask questions about assignments, better understand certain programming concepts, and generate practice problems to prepare for upcoming exams.

They were useful learning tools, but when it came to generating code, I wasn't particularly impressed. At least from my experience, these models struggled with understanding the importance of software engineering principles. They didn't consistently account for SOLID principles, method abstraction, separation of concerns, or the problems associated with magic values. They would often do exactly what you asked without considering whether what you requested was actually the best approach. They struggled to break larger projects into manageable components, understand previously written code, and identify the underlying causes of bugs.

And yet, during this period, I vividly remember people saying:

**"AI is going to replace all software developers."**

Whenever I heard that, I would chuckle. Sure, these models could retrieve information, explain programming concepts, and generate answers based on available documentation. But writing production-quality software was an entirely different challenge. Writing code is one thing. Understanding why that code should be written a certain way is another.

I still believe that a considerable amount of AI-generated code produced between 2020 and 2025 will require serious evaluation in the years to come. Not necessarily because all of it is poorly written, but because generating code without understanding its architecture, maintainability, security, or long-term consequences introduces technical debt that someone will eventually have to resolve.

And this brings me to something I feel strongly about.

**If someone relies entirely on AI to generate code but cannot understand, evaluate, or maintain what it produces, should that person really be responsible for deploying it into production?**

Personally, I don't think so. I have nothing against people using AI to learn programming or build applications. In fact, I encourage experimentation. But there is a difference between using AI as a learning tool and treating AI-generated code as automatically production-ready.

Code needs to be reviewed, tested, understood, and maintained. That responsibility doesn't disappear simply because an AI model generated it.

## Flash Forward to 2026: Something Has Changed

Now, moving forward into 2026, I've noticed a significant shift in the capabilities of these models. And my approach to using them has changed as well. I now use AI far more frequently in my development workflow. Not necessarily because it can write better code than I can, but because it can often write code significantly faster than I can. That distinction is important.

I can provide an agent with instructions, architectural requirements, and the necessary context, allowing it to implement a feature while I focus on reviewing the result, identifying mistakes, and ensuring that the implementation follows the intended design. Instead of spending hours writing repetitive implementations, I can dedicate more time to understanding the overall architecture and resolving the problems that require my attention.

And this shift became particularly noticeable when I started experimenting with Claude Sonnet 5. Its capabilities changed my understanding of how quickly technology is progressing.

We've all heard the saying that technology grows exponentially. But what interests me now isn't simply how quickly these systems are improving. It's whether we're adequately preparing ourselves for the consequences of that improvement.

**Are we developing these technologies faster than we're developing the practices needed to govern them?**

And if so, what happens when the capabilities of these systems begin exceeding our ability to properly evaluate their behavior? These are questions I believe developers and organizations need to take seriously.

Research already supports the argument that AI-assisted development can improve productivity. For example, a 2025 study involving 4,867 developers across Microsoft, Accenture, and another Fortune 100 company reported a 26.08% increase in completed tasks among developers using AI coding assistance.

However, faster development doesn't automatically mean better software. Productivity, maintainability, security, and correctness are different measurements, and we shouldn't confuse one with another.

## My Approach to Agent-Driven Development

One of the most interesting developments I've experienced is the ability to provide AI agents with architectural instructions and enough context to work on increasingly complex tasks. Rather than simply asking an LLM to generate a class or function, I can provide it with requirements that encourage it to follow SOLID principles, apply Test-Driven Development (TDD), and respect an existing software architecture.

I've started experimenting with a three-agent architecture:

**1. Planner Agent**

The planner agent is responsible for understanding the requirements and breaking the implementation into manageable tasks. I provide it with a functional document containing the context it needs to understand what I'm trying to develop.

This can include class requirements, existing architecture, third-party dependencies, extensions, and information about the environment in which the solution will operate. For example, when developing Microsoft Power Platform solutions, this might involve creating plugins, Power Apps Component Framework (PCF) controls, or functionality within a model-driven application. The planner's responsibility is to establish how the implementation should be approached before development begins.

**2. Tester Agent**

The tester agent focuses on validating the expected behavior of the implementation. Its responsibility is to establish test cases, identify potential edge cases, and verify that the developed functionality meets the requirements.

This is where I try to incorporate Test-Driven Development principles into the workflow. Instead of relying entirely on whether the generated code looks correct, I want the implementation to be evaluated against defined expectations.

**3. Developer Agent**

The developer agent is responsible for implementing the functionality based on the requirements and architectural plan. It writes the necessary code, works with the existing project structure, and makes changes based on the results of testing and review. These three agents work toward the same objective, but each has a different responsibility.

Of course, separating responsibilities between agents doesn't automatically guarantee that the resulting software will be correct. An agent can misunderstand requirements. A test can be incomplete. An implementation can technically pass its tests while still introducing architectural or security problems. That's why I still consider human oversight essential.

I'm also beginning to apply this approach to a game I've been developing. Certain features that would previously have required considerably more time to implement can now be developed through an agent-assisted workflow.

But mistakes still happen. And when they do, I need to understand the code well enough to identify the problem and resolve it, especially when the agent cannot.

**The agent might be responsible for generating the implementation, but I'm still responsible for understanding what gets implemented.**

One real-world example of how I've applied this three-agent architecture was during the development of a plugin integration within a client's environment. I was given two weeks to complete the implementation.

Now, if I had been developing this integration entirely on my own, without the assistance of AI agents, I genuinely believe it would have taken me approximately a month to complete. Not necessarily because the integration itself was incredibly difficult, but because a substantial amount of the development involved configurations, evaluating requirements, and accounting for operations that the plugins needed to handle.

Although we were provided with a functional document outlining the requirements, there were still several things we needed to evaluate. For example, which operations should each plugin respond to? Were they supposed to execute on a Create, Update, or Delete operation? How would we account for changes to certain Dataverse tables when some of those tables hadn't even been finalized yet? These are the kinds of considerations that require careful planning before you can even begin implementing the actual functionality.

And this is where my three-agent architecture became particularly useful. By providing the planner agent with the functional document, architectural instructions, and necessary development context, I could establish how the integration should be approached.

The tester agent was responsible for developing the necessary unit tests based on the expected functionality. Once those tests were established, the developer agent began implementing the plugins according to the requirements, using the tests to guide its implementation.

I also made sure that the agents were instructed to follow SOLID principles throughout development. This was particularly important because certain requirements and configurations were still subject to change.

By separating responsibilities and introducing interfaces where appropriate, we could reduce coupling between components. This made it easier to modify individual plugin implementations without requiring unnecessary changes throughout the integration. For example, if a plugin wasn't operating as expected, we could modify its implementation while preserving the contract established by its interface.

And that's something I believe is incredibly important when developing with AI agents.

**You shouldn't simply instruct an agent to write code. You should provide it with the architectural expectations that determine how that code needs to be written.**

The goal wasn't to generate as much code as possible within two weeks. The goal was to develop an integration that met the requirements while remaining maintainable, testable, and adaptable to changes. And by using this approach, I was able to complete the implementation within two weeks, rather than the approximately one month I estimated it would have taken me without agent assistance.

This experience demonstrates something important about agent-driven development.

**The real advantage isn't simply that agents can write code faster. It's that, when given the appropriate context and architectural guidance, they can help developers manage complex implementations within significantly shorter timeframes.**

And even then, the developer remains responsible for ensuring that the implementation meets the necessary standards.

## AI Agents Are Becoming Increasingly Capable, and That's Both Impressive and Frightening

What fascinates me most about modern AI agents is how much more they can accomplish compared to the LLMs I was experimenting with during college. They can reason through problems, analyze existing codebases, suggest abstractions, and debug implementations. Through integrations such as the Model Context Protocol (MCP), they can interact with external tools and development environments. Depending on the tools and permissions available, an agent can retrieve documentation, inspect resources, execute development commands, and perform actions that previously required direct human interaction.

And the improvements aren't limited to writing code. Modern models are becoming better at recognizing mistakes, using tools, and working through increasingly complex tasks. Anthropic's release of Claude Sonnet 5 demonstrated substantial improvements in reasoning, coding, tool use, and agentic performance compared to its predecessor. And with the release of Claude Opus 5.5, we've seen further improvements in complex software engineering tasks.

That's genuinely impressive. But it's also somewhat frightening. Because the more capable these systems become, the more important it is to understand what happens when something goes wrong.

**One thing I'm particularly interested in exploring is whether an agent can evaluate its own implementation, identify weaknesses, modify its approach, and repeatedly improve its output?**

To some extent, we can already build development workflows that perform iterative planning, implementation, testing, and refinement. But that isn't necessarily the same as an AI model independently improving its underlying intelligence. I think that distinction matters. Still, the possibility of increasingly autonomous systems raises questions about how we evaluate their behavior and maintain control over their actions.

And this brings me to what I believe will become one of the most important responsibilities in software development. Security.

## Agent Security Is Becoming a Developer's Responsibility

One of the most significant changes I've noticed is the growing ability of AI agents to interact directly with business applications and cloud environments. With Microsoft's expanding support for MCP integrations, agents can interact with services across the Microsoft ecosystem. This opens up opportunities for developers working with Power Platform, Azure, Dataverse, and other enterprise technologies.

Imagine being able to instruct an agent to help develop a Power Automate flow, implement a plugin, modify a model-driven application, or assist with building a canvas app. These are workflows that previously required developers to navigate multiple tools, configurations, and development processes manually. Now, depending on the available integrations, supported capabilities, and permissions, portions of that work can be delegated to an agent.

And it really makes you wonder:

**How long will it be before agents can manage substantial portions of an organization's development environment?**

But here's where I think we need to be extremely careful. Just because an agent can perform an action doesn't mean it should have permission to perform that action. As developers, we need to think beyond whether an agent can successfully complete a task. We need to consider what resources it can access, what changes it can make, and what happens if it behaves unexpectedly.

For example:

- Should an agent have access to every Power Platform environment within an organization?
- Should it be allowed to modify production solutions?
- Should it be able to create, update, or delete Power Automate flows without approval?
- Should it have access to sensitive Dataverse tables?
- Should it be permitted to execute changes using an account with administrative privileges?
- How do we monitor its actions and determine who is accountable when something goes wrong?

These aren't hypothetical concerns that we can simply ignore. OWASP has already published security guidance specifically addressing agentic applications, including risks involving tool misuse, identity and privilege abuse, unexpected code execution, and insecure communication between agents. Microsoft has also published guidance covering authentication, authorization, least-privilege access, monitoring, and governance for MCP integrations.

This reinforces something I've been thinking about quite frequently.

**The security of an AI agent isn't determined solely by how well the model follows instructions. It's also determined by the permissions, tools, and boundaries we establish around it.**

An agent should only have access to the resources required to complete its assigned task. If an agent only needs to work within a specific development environment, why should it have access to production? If it only needs to modify a particular solution, why should it have unrestricted access to unrelated resources? And if it only needs to retrieve information, why should it have permission to modify or delete anything? These are the kinds of questions I believe organizations need to ask before introducing increasingly autonomous agents into their workflows.

## My Responsibilities at Intouch365

Currently, as a developer at Intouch365, I've started taking on responsibilities involving how AI agents are used within our workspace. This includes evaluating which agents could improve productivity, determining what privileges they require, and understanding how we can introduce them without compromising the security of our environments.

Security is consistently on my mind whenever I work with agents. And at the moment, we're still actively testing how these systems can be used appropriately while ensuring that they operate within the guardrails we've established.

I currently have broad access to agent-development capabilities across our environments, including the ability to work with configurations that have varying levels of restrictions. However, that doesn't mean the agents I develop should inherit those same privileges. Each agent should operate within the permissions necessary for its assigned responsibilities.

Other members of the organization can already use certain agent capabilities within Microsoft applications, including Microsoft Fabric and Copilot Studio. But having the ability to work with agents across environments comes with a considerable amount of responsibility.

And honestly, I don't take that lightly. Because having access to powerful tools doesn't necessarily mean those tools should always be used to their full extent. In fact, I would argue that understanding when to restrict an agent is just as important as understanding how to develop one.

The goal shouldn't be to give every agent as much control as possible. The goal should be to give each agent exactly what it needs to accomplish its assigned responsibility. Nothing more.

This is why I'm particularly interested in establishing clear security boundaries around agent development. Whether that involves limiting access to specific environments, restricting permissions, evaluating available tools, or requiring human approval before sensitive operations, I believe these measures are essential.

And while we're still learning how to approach some of these challenges, I see this as an opportunity to continue growing as a developer. Not simply by learning how to use agents more effectively, but by understanding how to manage them responsibly.

## Are Developers Being Replaced, or Are Our Responsibilities Changing?

This is something I've been thinking about quite frequently. For years, people have been discussing whether AI will eventually replace software developers. And while I understand why that question continues to come up, I think it overlooks something important.

Software development has never been exclusively about writing code. It's about understanding problems, designing solutions, making architectural decisions, evaluating tradeoffs, and ensuring that the resulting software behaves as intended. AI is changing how we perform some of those responsibilities. But that doesn't mean those responsibilities disappear.

If anything, I believe developers will increasingly need to understand software architecture, security, testing, and system design to properly evaluate what AI agents produce. Because when an agent generates hundreds or thousands of lines of code, someone still needs to determine whether that implementation makes sense. Someone needs to evaluate whether it introduces unnecessary complexity. Someone needs to understand whether it follows the existing architecture. And someone needs to ensure that it doesn't introduce vulnerabilities into the application or the environment in which it operates.

An AI agent can assist with those evaluations, but delegating the evaluation doesn't eliminate the need for accountability.

This is also why I believe learning the fundamentals of programming remains incredibly important. If you're just starting your journey as a developer, don't abandon the process of learning how to write code simply because an AI agent can generate it for you.

Learn how data structures work. Learn how algorithms work. Understand object-oriented programming, design patterns, software architecture, and testing. Learn how to debug your own implementations. Because the better you understand these concepts, the better equipped you'll be to evaluate and direct the work performed by AI agents.

**AI should expand what you're capable of doing, not eliminate your ability to understand what you're building.**

## We Need to Prepare for What's Coming

Looking back at the development of LLMs throughout the early 2020s, it's remarkable how much their capabilities have improved. What began as systems primarily used to answer questions and generate relatively simple code has evolved into increasingly capable agents that can interact with tools, navigate development environments, and assist with complex software engineering tasks. And recent models such as Claude Sonnet 5 and Opus 5.5 have reinforced just how quickly these capabilities can change.

But I don't think the most important question is how powerful the next model will become. I think the more important question is:

**Are we preparing ourselves to use that power responsibly?**

As developers, we need to understand how these systems can benefit our organizations while also preparing for the risks they introduce. That means taking security measures seriously. It means understanding architectural management. It means defining agent responsibilities, evaluating their behavior, and establishing appropriate access controls. It means recognizing that faster development isn't always better development. And most importantly, it means remaining adaptable.

I don't believe developers should reject these technologies simply because they challenge the way we've traditionally worked. But I also don't believe we should blindly adopt them without understanding the consequences. There's a balance that needs to be established. We should embrace the opportunities these systems provide while continuing to question their limitations, evaluate their risks, and hold ourselves accountable for the software we develop with them.

Because at the end of the day, an agent is still a tool. An incredibly capable tool, certainly. But one that requires direction, evaluation, and responsibility. And as these systems continue improving, I believe our responsibilities as developers will continue evolving alongside them.

We need to remain curious. We need to remain critical. And we need to keep learning. Because the future of software development isn't something we're simply waiting for anymore.

**We're already living in it.**

And those who refuse to adapt may eventually find themselves left behind. But those who learn how to combine strong engineering fundamentals with the capabilities of AI agents will be better prepared for whatever comes next.
`,
        references: [
            {
                title: "Generative AI and the Nature of Work: Field Experiments with GitHub Copilot (MIT Economics)",
                url: "https://economics.mit.edu/sites/default/files/inline-files/draft_copilot_experiments.pdf"
            },
            {
                title: "Introducing Claude Sonnet 5 (Anthropic)",
                url: "https://www.anthropic.com/news/claude-sonnet-5"
            },
            {
                title: "Claude Opus 5.5 (Anthropic)",
                url: "https://www.anthropic.com/claude-opus-5-5"
            },
            {
                title: "Extend your agent with Model Context Protocol (Microsoft Copilot Studio)",
                url: "https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/extend-with-model-context-protocol"
            },
            {
                title: "Azure MCP Server security (Microsoft Learn)",
                url: "https://learn.microsoft.com/en-us/azure/developer/azure-mcp-server/security"
            },
            {
                title: "OWASP Top 10 for Agentic Applications 2026",
                url: "https://genai.owasp.org/top-10-for-agentic-applications-2026/"
            }
        ]
    },
    {
        id: 2,
        title: "My Addiction is Back",
        date: "February 22, 2026",
        image: "Landscape.jpg",
        content: `
Yes...it is true, I have started playing NMS once again! but I can explain...ok maybe I can't. BUUUT there was a cool expedition called Remnant that just came out which has so many exciting features that were implemented into the game! I mean how could I resist such an exciting new expedition and new toys to play with!!

I have been playing this game since this Friday and it never seeks to dissapoint! New customizations to your exocraft, a new expedition where you get to roam around with friends on a planet, and new points of interest to explore! I think one of my favorite additions with the new exavator tool that they added for the exocraft. Everytime you ram into a plant or rock you gain a bit of resources from it!

OH and how could I not forget about the anti-gravity gun that they added! YES a gun that defies the laws of physics!! What more could you ask for! (Ok I'm still asking for a lot, but we will express those thoughts for another time). I am honestly amazed by how much Hello Games are continuously investing into this game. It just makes me more hyped for what **Light No Fire** will bring to the table!

I have been amazed by the amount of content that a company is able to pull out each year for the community, it's honestly a breath of fresh air knowing that there IS a company that cares more about the customers enjoyment than making a quick buck like all of those greedy companies out there. AKA (**EA, Ubisoft, Activision, Bethesda**).

If there is one thing that I also say and was taught back at school is that **the customer is always right**. And Hello Games by far has been proving that.

Honestly way to go! Now as you can excuse me, I have some NM/CHORES to do!!
`,
    },
    {
        id: 1,
        title: "Trial Article",
        date: "January 17, 2026",
        image: null,
        content: `
My goal is to publish weekly articles, or at least be consistent with article writing. I always want to give updates on what I am doing. And this will give me the chance to do so. I genuinely love writing what I've been up to. And this can be a great opportunity to express every project i've worked on deeply.

The intentions are simple, write an article that relates to a project i've worked on. Or write an article that relates to technology that I enjoy playing around with. I can also see myself expressing in my articles current issues as well. But I'm going to make sure that any political topics are not being expressed completely.

This is the starting point to officiall writing articles, I can't wait to share my experiences here in the Netherlands deeply. I think some of my future articles will most likely be around that.
`,
    }
]

---
title: WebMCP API
slug: Web/API/WebMCP_API
page-type: web-api-overview
status:
  - experimental
browser-compat: api.ModelContext
spec-urls: https://webmachinelearning.github.io/webmcp/
---

{{SeeCompatTable}}{{DefaultAPISidebar("WebMCP API")}}

> [!WARNING]
> This feature is currently opposed by one browser vendor.
> See the [Standards positions](#standards_positions) section below for details.

The **WebMCP API** allows web developers to expose their web application functionality as "tools" - distinct blocks of functionality with natural language descriptions and structured schemas that can be invoked by AI agents to complete specific tasks. Web pages that use WebMCP are akin to [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) servers that implement tools in client-side script instead of on the backend. WebMCP enables users and agents to work together within the same web interface, using existing application logic and maintaining shared context and user control.

## Concepts and usage

When you tell an AI agent to visit a webpage and perform a specific task (such as "book a hotel reservation" or "order next week's groceries"), the agent generally has to infer what it needs to do on the page to achieve this. A well-designed, usable site with properly-used semantic HTML will give AI agents (and humans!) a better chance of success, but the imprecise nature of how AI uses educated guesses to guide its **actuation** (meaning how the agent interacts with website tooling, filling out forms and clicking buttons like a human user would) still causes it to make mistakes.

The WebMCP API is designed to increase the success rate of AI agent interactions by enabling web documents to provide unambiguous descriptions of how tools should be used, what their input and output data structures should look like, what code should be run when the tool is executed, etc. Using these tools requires a two-step process:

1. Each web document registers tools that follow the [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) standard, causing them to act like MCP servers.
2. AI agents that support MCP tools can then visit those websites and use those tools to guide how they interact with the site.

There are two ways of registering tools:

- The WebMCP API provides an imperative way to register tools. The {{domxref("Document.modelContext")}} property provides access to the document's {{domxref("ModelContext")}} object, which contains methods for controlling and managing MCP tools. The {{domxref("ModelContext.registerTool()")}} method registers a new tool.
- WebMCP also provides a declarative equivalent, consisting mainly of HTML attributes that define a tool by annotating a set of elements, typically a {{htmlelement("form")}} and its {{htmlelement("input")}}s — for example, the `<form>` element's [`toolname`](/en-US/docs/Web/HTML/Reference/Elements/form#toolname) and [`tooldescription`](/en-US/docs/Web/HTML/Reference/Elements/form#tooldescription) define a tool's {{domxref("Tool.name", "name")}} and {{domxref("Tool.description", "description")}}. The browser will automatically register a tool based on an annotated form, provided the `toolname` and `tooldescription` attributes are both present.

A registered tool is **activated** by an AI agent to manipulate functionality on a webpage and produce a specific result. Because of this, a user can work alongside an agent on the same page. It is also possible to specify that an AI agent can automatically submit a form it has filled out on the user's behalf (using the [`toolautosubmit`](/en-US/docs/Web/HTML/Reference/Elements/form#toolautosubmit) boolean attribute) rather than holding off so the user can check its entries and submit the form manually once they are satisfied.

See [Using the WebMCP API](/en-US/docs/Web/API/WebMCP_API/Using) for a walkthrough of how the API works.

## Interfaces

- {{domxref("ModelContext")}} {{Experimental_Inline}}
  - : Provides methods and events for registering and managing a document's MCP tools.
- {{domxref("Tool")}} {{Experimental_Inline}}
  - : Represents a registered MCP tool and provides descriptions of it.
- {{domxref("ToolActivatedEvent")}} {{Experimental_Inline}}
  - : The event object for the {{domxref("ModelContext.toolactivated_event", "toolactivated")}} event, which is fired when a tool is activated by an AI agent, specifically when its [`execute`](/en-US/docs/Web/API/ModelContext/registerTool#execute) callback is invoked.
- {{domxref("ToolCancelEvent")}} {{Experimental_Inline}}
  - : The event object for the {{domxref("ModelContext.toolcancel_event", "toolcancel")}} event, which is fired when the execution of a previously-activated tool is canceled.

### Extensions to other interfaces

- {{domxref("Document.modelContext")}} {{Experimental_Inline}}
  - : The API's entry point — contains the current document's {{domxref("ModelContext")}} object.
- {{domxref("SubmitEvent.agentInvoked")}} {{Experimental_Inline}}
  - : A boolean value; `true` indicates that the associated form was submitted by an AI agent. Relevant to declarative MCP.
- {{domxref("SubmitEvent.respondWith()")}} {{Experimental_Inline}}
  - : Passes a {{jsxref("Promise")}} to the browser that is resolved with the tool's output, which is serialized and passed back to the AI agent. Relevant to declarative MCP.

## HTML features

- `<form>`: [`toolname`](/en-US/docs/Web/HTML/Reference/Elements/form#toolname) attribute
  - : Defines a tool's name; equivalent to the {{domxref("ModelContext.registerTool()")}} method's [`name`](/en-US/docs/Web/API/ModelContext/registerTool#name) property.
- `<form>`: [`tooldescription`](/en-US/docs/Web/HTML/Reference/Elements/form#tooldescription) attribute
  - : Defines a tool's description; equivalent to the {{domxref("ModelContext.registerTool()")}} method's [`description`](/en-US/docs/Web/API/ModelContext/registerTool#description) property.
- `<form>`: [`toolautosubmit`](/en-US/docs/Web/HTML/Reference/Elements/form#toolautosubmit) attribute
  - : A boolean attribute; its presence specifies that an AI agent can automatically submit the form.
- [`toolparamdescription`](/en-US/docs/Web/HTML/Reference/Global_attributes/toolparamdescription) global attribute
  - : Defines a description for a parameter (as defined by a form element, typically an `<input>`) of a tool's input schema. Equivalent to an [`inputSchema` `description`](/en-US/docs/Web/API/ModelContext/registerTool#description_2) property.

## CSS features

- {{cssxref(":tool-form-active")}}
  - : Matches a `<form>` annotated with WebMCP attributes when the tool it defines is activated: that is, from when an AI agent focuses the form and starts to fill out its fields, up until the form is auto-submitted and its `respondWith()` promise resolves, or the form activation is canceled.
- {{cssxref(":tool-submit-active")}}
  - : Matches the submit button of a `<form>` that is matching `:tool-form-active`.

## Security considerations

The WebMCP specification controls access to its features via the {{httpheader('Permissions-Policy/tools','tools')}} {{httpheader("Permissions-Policy")}} directive. Where a policy specifically disallows the use of the WebMCP API, any attempts to register a tool will fail with a `NotAllowedError` {{domxref("DOMException")}}.

## Examples

For a full example, see the following demos:

- [Declarative WebMCP example](https://github.com/mdn/dom-examples/tree/main/webmcp/declarative): A basic HTML form-driven app that allows you to generate a character sheet for a fictional roleplaying game, registered as a WebMCP tool using the WebMCP HTML attributes ([run example live](https://mdn.github.io/dom-examples/webmcp/declarative/)).
- [Imperative WebMCP example](https://github.com/mdn/dom-examples/tree/main/webmcp/imperative): The same app as the previous example, this time registered as a WebMCP tool using the WebMCP JavaScript API ([run example live](https://mdn.github.io/dom-examples/webmcp/imperative/)).

## Specifications

{{Specifications}}

### Standards positions

One browser vendor [opposes](/en-US/docs/Glossary/Web_standards#opposing_standards) this specification.
Known standards positions are as follows:

- Mozilla (Firefox): [Neutral](https://mozilla.github.io/standards-positions/#1412)
- Apple (Safari): [Negative](https://webkit.org/standards-positions/#position-670)

## Browser compatibility

{{Compat}}

## See also

- [WebMCP](https://developer.chrome.com/docs/ai/webmcp) on developer.chrome.com (2026)

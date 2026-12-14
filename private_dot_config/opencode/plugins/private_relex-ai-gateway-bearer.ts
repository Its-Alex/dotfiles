// The RELEX AI Gateway's Anthropic route rejects `x-api-key` (401) and only
// accepts the key as a bearer token; the Anthropic package has no setting for that.
// Plain object export because `Plugin.define` needs `@opencode/plugin` at runtime.

async function setup(ctx: any) {
  await ctx.session.hook(
    "http.request",
    (event: any) => {
      const apiKey = event.request.headers.get("x-api-key")
      if (!apiKey) return
      event.request.headers.delete("x-api-key")
      event.request.headers.set("authorization", `Bearer ${apiKey}`)
    },
    { providerID: "relex-anthropic" },
  )
}

export default { id: "relex-ai-gateway-bearer", setup }

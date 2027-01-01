import{B,E,F,G,I,K,O,R,X,Z,l,q}from"./index-BE05G_sz.js";import{t as ee}from"./caution.js";import{t}from"./code.js";import{i,n,r,t as g}from"./title.js";import{t as _}from"./inline_code.js";import{t as v}from"./note.js";import{t as te}from"./tip.js";import{a,s as ne}from"./navbar.js";var re=O(`<span>You are also welcome to <a>contribute</a> back if you can.</span>`),ie=O(`<span>Form structs can define slices and files.</span> <!> <span>You can open and read the file.</span> <!> <span>Remember to close your files.</span> <!>`,1),ae=O(`<span>Session id must always be negotiated before invoking <!>.</span>`),oe=O(`<span>The session id is retrieved from the client’s <!> cookie.</span> <br/> <span>If the client doesn’t provide such cookie, <!> creates a new session id and sends the cookie to the client.</span> <!>`,1),se=O(`<!> <span>All internals of the framework are exposed.</span> <br/> <span>You can modify these internals, in fact it is intended for you to do so.</span> <!> <br/> <br/> <!> <span>You can start an http server with <!>.</span> <!> <br/> <br/> <!> <span>Route patterns can define dynamic path fields using <!> syntax.</span> <br/> <span>Path fields can then be retrieved with <!>.</span> <!> <br/> <br/> <!> <span>Use <!> to retrieve messages sent by the client.</span> <!> <span>Use <!> to send a message to the client.</span> <!> <br/> <br/> <!> <span>Use <!> to retrieve header fields sent by the client.</span> <!> <span>Use <!> and <!> to send header fields to the client.</span> <!> <br/> <br/> <!> <span>Use <!> to retrieve query fields.</span> <!> <br/> <br/> <!> <span>Use <!> to receive content as multipart form or url encoded form when using <!> and <!> http verbs.</span> <!> <!> <br/> <br/> <!> <span>Use <!> to receive content as json when using <!> and <!> http verbs and <!> to send json content.</span> <!> <br/> <br/> <!> <span>Use <!> to retrieve cookies and <!> to send
        them.</span> <!> <br/> <br/> <!> <span>Use <!> to negotiate a session id with the client.</span> <!> <!> <br/> <br/> <!> <span>Use <!> to redirect to another page.</span> <!>`,1);function b(O,b){q(b,!0),r(O,{title:`Basics`,get prefix(){return b.prefix},rightSidebar:(B,E)=>{n(B,{get body(){return(E?.()).body},items:[{shift:0,text:`Basics`},{shift:0,text:`Serve`},{shift:0,text:`Path Fields`},{shift:0,text:`Messages`},{shift:0,text:`Headers Fields & Status`},{shift:0,text:`Queries`},{shift:0,text:`Forms`},{shift:0,text:`Json`},{shift:0,text:`Cookies`},{shift:0,text:`Session Id`},{shift:0,text:`Redirect`}]})},footer:E=>{{let F=G(()=>({label:`Get Started`,href:a(`/get_started`,{prefix:b.prefix})})),I=G(()=>({label:`Web Sockets`,href:a(`/web_sockets`,{prefix:b.prefix})}));i(E,{get previous(){return B(F)},get next(){return B(I)}})}},children:(B,G)=>{var K=se(),O=I(K);g(O,{text:`Basics`});var q=R(O,8);v(q,{children:(B,G)=>{var I=re(),K=R(F(I));l(K,B=>({...B}),[()=>ne(a(`/contributing`,{prefix:b.prefix}))]),X(),Z(I),E(B,I)},$$slots:{default:!0}});var i=R(q,6);g(i,{text:`Serve`});var n=R(i,2),r=R(F(n));_(r,{source:`servers.Start()`}),X(),Z(n);var ce=R(n,2);t(ce,{lang:`go`,source:`
            package main

            import (
                "main/lib/web/routes"
                "main/lib/web/scopes"
                "main/lib/web/servers"
                "net/http"
            )

            var _ = servers.Start(servers.StartOptions{ // Starts server.
                Routes: []routes.Route{
                    {
                        Pattern: "GET /", 
                        Handler: func(_ scopes.Scope, _ *http.Request, _ http.ResponseWriter) {
                            // ---> Handle request here. <---
                        },
                    },
                },
            })
        `});var le=R(ce,6);g(le,{text:`Path Fields`});var x=R(le,2),ue=R(F(x));_(ue,{source:`{}`}),X(),Z(x);var S=R(x,4),de=R(F(S));_(de,{source:`request.PathValue()`}),X(),Z(S);var C=R(S,2);t(C,{lang:`go`,source:`
            package main

            import (
                "main/lib/web/routes"
                "main/lib/web/scopes"
                "net/http"
            )

            var _ = routes.Route{
                Pattern: "GET /{name}",
                Handler: func(_ scopes.Scope, request *http.Request, _ http.ResponseWriter) {
                    _ = request.PathValue("name") // Receives path field "name".
                },
            }
        `});var w=R(C,6);g(w,{text:`Messages`});var T=R(w,2),et=R(F(T));_(et,{source:`io.ReadAll()`}),X(),Z(T);var f=R(T,2);t(f,{lang:`go`,source:`
            package main

            import (
                "io"
                "main/lib/web/routes"
                "main/lib/web/scopes"
                "net/http"
            )

            var _ = routes.Route{
                Pattern: "GET /",
                Handler: func(_ scopes.Scope, request *http.Request, _ http.ResponseWriter) {
                    _, _ = io.ReadAll(request.Body) // Receives message.
                },
            }
        `});var D=R(f,2),tt=R(F(D));_(tt,{source:`writer.Write()`}),X(),Z(D);var o=R(D,2);t(o,{lang:`go`,source:`
            package main

            import (
                "main/lib/web/routes"
                "main/lib/web/scopes"
                "net/http"
            )

            var _ = routes.Route{
                Pattern: "GET /",
                Handler: func(_ scopes.Scope, _ *http.Request, writer http.ResponseWriter) {
                    _, _ = writer.Write([]byte("hello")) // Sends message "hello".
                },
            }
        `});var k=R(o,6);g(k,{text:`Headers Fields & Status`});var A=R(k,2),nt=R(F(A));_(nt,{source:`request.Header.Get()`}),X(),Z(A);var j=R(A,2);t(j,{lang:`go`,source:`
            package main

            import (
                "main/lib/web/routes"
                "main/lib/web/scopes"
                "net/http"
            )

            var _ = routes.Route{
                Pattern: "GET /",
                Handler: func(_ scopes.Scope, request *http.Request, _ http.ResponseWriter) {
                    _ = request.Header.Get("Accept") // Retrieves header field "Accept".
                },
            }
        `});var M=R(j,2),N=R(F(M));_(N,{source:`writer.Header().Set()`});var rt=R(N,2);_(rt,{source:`writer.WriteHeader()`}),X(),Z(M);var P=R(M,2);t(P,{lang:`go`,source:`
            package main

            import (
                "main/lib/web/routes"
                "main/lib/web/scopes"
                "net/http"
            )

            var _ = routes.Route{
                Pattern: "GET /",
                Handler: func(_ scopes.Scope, _ *http.Request, writer http.ResponseWriter) {
                    writer.Header().Set("Content-Type", "text/html") // Sets header field "Content-Type" 
                                                                     // with value "text/html".
                    writer.WriteHeader(200)                          // Sends status 200 and 
                                                                     // header fields to the client.
                },
            }
        `});var m=R(P,6);g(m,{text:`Queries`});var p=R(m,2),it=R(F(p));_(it,{source:`request.URL.Query().Get()`}),X(),Z(p);var L=R(p,2);t(L,{lang:`go`,source:`
            package main

            import (
                "main/lib/web/routes"
                "main/lib/web/scopes"
                "net/http"
            )

            var _ = routes.Route{
                Pattern: "GET /",
                Handler: func(_ scopes.Scope, request *http.Request, _ http.ResponseWriter) {
                    _ = request.URL.Query().Get("name") // Retrieves query field "name".
                },
            }
        `});var at=R(L,6);g(at,{text:`Forms`});var s=R(at,2),z=R(F(s));_(z,{source:`receive.Form()`});var e=R(z,2);_(e,{source:`POST`});var ot=R(e,2);_(ot,{source:`GET`}),X(),Z(s);var V=R(s,2);t(V,{lang:`go`,source:`
            package main

            import (
                "main/lib/web/receive"
                "main/lib/web/routes"
                "main/lib/web/scopes"
                "net/http"
            )

            var _ = routes.Route{
                Pattern: "GET /",
                Handler: func(_ scopes.Scope, request *http.Request, _ http.ResponseWriter) {
                    var form struct {                // Creates a zero initialized form.
                        Name string \`form:"name"\`
                    }
                    _ = receive.Form(request, &form) // Receives data into form.
                },
            }
        `});var H=R(V,2);te(H,{children:(B,F)=>{var G=ie(),K=R(I(G),2);t(K,{lang:`go`,source:`
                package main

                import (
                    "main/lib/web/receive"
                    "main/lib/web/routes"
                    "main/lib/web/scopes"
                    "mime/multipart"
                    "net/http"
                )

                var _ = routes.Route{
                    Pattern: "GET /",
                    Handler: func(_ scopes.Scope, request *http.Request, _ http.ResponseWriter) {
                        var form struct {
                            Name     string               \`form:"name"\`
                            Comments []string             \`form:"comments"\` // Slice of strings.
                            File     multipart.FileHeader \`form:"file"\`     // File handler.
                        }
                        _ = receive.Form(request, &form) // Receives data into form.
                    },
                }
            `});var O=R(K,4);t(O,{lang:`go`,source:`
                src, _ := form.File.Open()
                dst, _ := os.Create("my-file.txt")
                io.Copy(src, dst)
            `});var X=R(O,4);t(X,{lang:`go`,source:`
                defer src.Close()
                defer dst.Close()
            `}),E(B,G)},$$slots:{default:!0}});var U=R(H,6);g(U,{text:`Json`});var W=R(U,2),h=R(F(W));_(h,{source:`receive.Json()`});var y=R(h,2);_(y,{source:`POST`});var d=R(y,2);_(d,{source:`PUT`});var st=R(d,2);_(st,{source:`send.Json()`}),X(),Z(W);var J=R(W,2);t(J,{lang:`go`,source:`
            package main

            import (
                "main/lib/web/receive"
                "main/lib/web/routes"
                "main/lib/web/scopes"
                "main/lib/web/send"
                "net/http"
            )

            type GreetingDetails struct {   // Defines a struct in which to
                Name string \`json:"name"\` // store the json content.
            }

            var _ = routes.Route{
                Pattern: "GET /",
                Handler: func(_ scopes.Scope, request *http.Request, writer http.ResponseWriter) {
                    var details GreetingDetails         // Creates a zero value.
                    _ = receive.Json(request, &details) // Unmarshals the content into details.
                    _ = send.Json(writer, details)      // Sends content back as json.
                },
            }
        `});var Y=R(J,6);g(Y,{text:`Cookies`});var c=R(Y,2),ct=R(F(c));_(ct,{source:`receive.Cookie()`});var lt=R(ct,2);_(lt,{source:`send.Cookie()`}),X(),Z(c);var ut=R(c,2);t(ut,{lang:`go`,source:`
            package main

            import (
                "main/lib/web/receive"
                "main/lib/web/routes"
                "main/lib/web/scopes"
                "main/lib/web/send"
                "net/http"
            )

            var _ = routes.Route{
                Pattern: "GET /",
                Handler: func(_ scopes.Scope, request *http.Request, writer http.ResponseWriter) {
                    nickname, _ := receive.Cookie(request, "nickname") // Retrieves cookie "nickname".
                    send.Cookie(writer, "nickname", nickname)          // Sends it back.
                },
            }
        `});var dt=R(ut,6);g(dt,{text:`Session Id`});var u=R(dt,2),en=R(F(u));_(en,{source:`negotiate.SessionId()`}),X(),Z(u);var tn=R(u,2);t(tn,{lang:`go`,source:`
            package main

            import (
                "main/lib/web/negotiate"
                "main/lib/web/routes"
                "main/lib/web/scopes"
                "net/http"
            )

            var _ = routes.Route{
                Pattern: "GET /",
                Handler: func(_ scopes.Scope, request *http.Request, writer http.ResponseWriter) {
                    _, _ = negotiate.SessionId(writer, request) // Negotiates session id and returns it.
                },
            }
        `});var nn=R(tn,2);v(nn,{children:(B,G)=>{var K=oe(),O=I(K),l=R(F(O));_(l,{source:`session-id`}),X(),Z(O);var q=R(O,4),t=R(F(q));_(t,{source:`negotiate.SessionId()`}),X(),Z(q);var i=R(q,2);ee(i,{children:(B,G)=>{var I=ae(),K=R(F(I));_(K,{source:`writer.WriteHeader()`}),X(),Z(I),E(B,I)},$$slots:{default:!0}}),E(B,K)},$$slots:{default:!0}});var Q=R(nn,6);g(Q,{text:`Redirect`});var $=R(Q,2),rn=R(F($));_(rn,{source:`send.ToLocation()`}),X(),Z($);var an=R($,2);t(an,{lang:`go`,source:`
            package main

            import (
                "main/lib/web/routes"
                "main/lib/web/scopes"
                "main/lib/web/send"
                "net/http"
            )

            var _ = routes.Route{
                Pattern: "GET /",
                Handler: func(_ scopes.Scope, _ *http.Request, writer http.ResponseWriter) {
                    send.ToLocation(writer, "/some-other-page") // Sends client to some-other-page.
                },
            }
        `}),E(B,K)},$$slots:{rightSidebar:!0,footer:!0,default:!0}}),K()}export{b as default};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYmFzaWNzLmpzIiwibmFtZXMiOlsiQmFzaWNzIiwiJCRhbmNob3IiLCIkJHByb3BzIiwiUGFnZSIsIiQkYXJnMCIsIlJpZ2h0U2lkZWJhciIsIiQwIiwiJC5kZXJpdmVkIiwiYmFzZSIsIiQxIiwiRm9vdGVyIiwiVGl0bGUiLCJub2RlIiwiTm90ZSIsIm5vZGVfMSIsInNwYW4iLCJyb290IiwiYSIsIiQuc2libGluZyIsIiQuY2hpbGQiLCIkLmF0dHJpYnV0ZV9lZmZlY3QiLCJocmVmIiwiJC5yZXNldCIsIiQuYXBwZW5kIiwibm9kZV8yIiwic3Bhbl8xIiwibm9kZV8zIiwiSW5saW5lQ29kZSIsIm5vZGVfNCIsIkNvZGUiLCJub2RlXzUiLCJzcGFuXzIiLCJub2RlXzYiLCJzcGFuXzMiLCJub2RlXzciLCJub2RlXzgiLCJub2RlXzkiLCJzcGFuXzQiLCJub2RlXzEwIiwibm9kZV8xMSIsInNwYW5fNSIsIm5vZGVfMTIiLCJub2RlXzEzIiwibm9kZV8xNCIsInNwYW5fNiIsIm5vZGVfMTUiLCJub2RlXzE2Iiwic3Bhbl83Iiwibm9kZV8xNyIsIm5vZGVfMTgiLCJub2RlXzE5Iiwibm9kZV8yMCIsInNwYW5fOCIsIm5vZGVfMjEiLCJub2RlXzIyIiwibm9kZV8yMyIsInNwYW5fOSIsIm5vZGVfMjQiLCJub2RlXzI1Iiwibm9kZV8yNiIsIm5vZGVfMjciLCJUaXAiLCJub2RlXzI4Iiwibm9kZV8yOSIsIm5vZGVfMzAiLCJub2RlXzMxIiwibm9kZV8zMiIsInNwYW5fMTAiLCJub2RlXzMzIiwibm9kZV8zNCIsIm5vZGVfMzUiLCJub2RlXzM2Iiwibm9kZV8zNyIsIm5vZGVfMzgiLCJzcGFuXzExIiwibm9kZV8zOSIsIm5vZGVfNDAiLCJub2RlXzQxIiwibm9kZV80MiIsInNwYW5fMTIiLCJub2RlXzQzIiwibm9kZV80NCIsIm5vZGVfNDUiLCJzcGFuXzEzIiwiJC5maXJzdF9jaGlsZCIsImZyYWdtZW50XzUiLCJub2RlXzQ2Iiwic3Bhbl8xNCIsIm5vZGVfNDciLCJub2RlXzQ4IiwiQ2F1dGlvbiIsInNwYW5fMTUiLCJyb290XzIiLCJub2RlXzQ5Iiwibm9kZV81MCIsInNwYW5fMTYiLCJub2RlXzUxIiwibm9kZV81MiJdLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2xpYi92aWV3cy9iYXNpY3Muc3ZlbHRlIl0sInNvdXJjZXNDb250ZW50IjpbIjxzY3JpcHQgbGFuZz1cInRzXCI+XG4gICAgaW1wb3J0IENhdXRpb24gZnJvbSBcIiRsaWIvY29tcG9uZW50cy9jYXV0aW9uLnN2ZWx0ZVwiXG4gICAgaW1wb3J0IENvZGUgZnJvbSBcIiRsaWIvY29tcG9uZW50cy9jb2RlLnN2ZWx0ZVwiXG4gICAgaW1wb3J0IEZvb3RlciBmcm9tIFwiJGxpYi9jb21wb25lbnRzL2Zvb3Rlci5zdmVsdGVcIlxuICAgIGltcG9ydCBJbmxpbmVDb2RlIGZyb20gXCIkbGliL2NvbXBvbmVudHMvaW5saW5lX2NvZGUuc3ZlbHRlXCJcbiAgICBpbXBvcnQgTm90ZSBmcm9tIFwiJGxpYi9jb21wb25lbnRzL25vdGUuc3ZlbHRlXCJcbiAgICBpbXBvcnQgUGFnZSBmcm9tIFwiJGxpYi9jb21wb25lbnRzL3BhZ2Uuc3ZlbHRlXCJcbiAgICBpbXBvcnQgUmlnaHRTaWRlYmFyIGZyb20gXCIkbGliL2NvbXBvbmVudHMvcmlnaHRfc2lkZWJhci5zdmVsdGVcIlxuICAgIGltcG9ydCBUaXAgZnJvbSBcIiRsaWIvY29tcG9uZW50cy90aXAuc3ZlbHRlXCJcbiAgICBpbXBvcnQgVGl0bGUgZnJvbSBcIiRsaWIvY29tcG9uZW50cy90aXRsZS5zdmVsdGVcIlxuICAgIGltcG9ydCB7IGJhc2UgfSBmcm9tIFwiJGxpYi9zY3JpcHRzL3N0cmluZ3MvYmFzZVwiXG4gICAgaW1wb3J0IHsgaHJlZiB9IGZyb20gXCIkbGliL3NjcmlwdHMvd2ViL2hyZWYuc3ZlbHRlXCJcbiAgICBsZXQgeyBwcmVmaXggfSA9ICRwcm9wcygpXG48L3NjcmlwdD5cblxuPFBhZ2UgdGl0bGU9XCJCYXNpY3NcIiB7cHJlZml4fT5cbiAgICA8VGl0bGUgdGV4dD1cIkJhc2ljc1wiIC8+XG4gICAgPHNwYW4+IEFsbCBpbnRlcm5hbHMgb2YgdGhlIGZyYW1ld29yayBhcmUgZXhwb3NlZC4gPC9zcGFuPlxuICAgIDxiciAvPlxuICAgIDxzcGFuPiBZb3UgY2FuIG1vZGlmeSB0aGVzZSBpbnRlcm5hbHMsIGluIGZhY3QgaXQgaXMgaW50ZW5kZWQgZm9yIHlvdSB0byBkbyBzby4gPC9zcGFuPlxuICAgIDxOb3RlPlxuICAgICAgICA8c3Bhbj5cbiAgICAgICAgICAgIFlvdSBhcmUgYWxzbyB3ZWxjb21lIHRvIDxhIHsuLi5ocmVmKGJhc2UoXCIvY29udHJpYnV0aW5nXCIsIHsgcHJlZml4IH0pKX0+Y29udHJpYnV0ZTwvYT4gYmFjayBpZiB5b3UgY2FuLlxuICAgICAgICA8L3NwYW4+XG4gICAgPC9Ob3RlPlxuICAgIDxiciAvPlxuICAgIDxiciAvPlxuICAgIDxUaXRsZSB0ZXh0PVwiU2VydmVcIiAvPlxuICAgIDxzcGFuPlxuICAgICAgICBZb3UgY2FuIHN0YXJ0IGFuIGh0dHAgc2VydmVyIHdpdGggPElubGluZUNvZGUgc291cmNlPVwic2VydmVycy5TdGFydCgpXCIgLz4uXG4gICAgPC9zcGFuPlxuICAgIDxDb2RlXG4gICAgICAgIGxhbmc9XCJnb1wiXG4gICAgICAgIHNvdXJjZT17YFxuICAgICAgICAgICAgcGFja2FnZSBtYWluXG5cbiAgICAgICAgICAgIGltcG9ydCAoXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvcm91dGVzXCJcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9zY29wZXNcIlxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3NlcnZlcnNcIlxuICAgICAgICAgICAgICAgIFwibmV0L2h0dHBcIlxuICAgICAgICAgICAgKVxuXG4gICAgICAgICAgICB2YXIgXyA9IHNlcnZlcnMuU3RhcnQoc2VydmVycy5TdGFydE9wdGlvbnN7IC8vIFN0YXJ0cyBzZXJ2ZXIuXG4gICAgICAgICAgICAgICAgUm91dGVzOiBbXXJvdXRlcy5Sb3V0ZXtcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgICAgUGF0dGVybjogXCJHRVQgL1wiLCBcbiAgICAgICAgICAgICAgICAgICAgICAgIEhhbmRsZXI6IGZ1bmMoXyBzY29wZXMuU2NvcGUsIF8gKmh0dHAuUmVxdWVzdCwgXyBodHRwLlJlc3BvbnNlV3JpdGVyKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLy8gLS0tPiBIYW5kbGUgcmVxdWVzdCBoZXJlLiA8LS0tXG4gICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB9KVxuICAgICAgICBgfVxuICAgIC8+XG4gICAgPGJyIC8+XG4gICAgPGJyIC8+XG4gICAgPFRpdGxlIHRleHQ9XCJQYXRoIEZpZWxkc1wiIC8+XG4gICAgPHNwYW4+Um91dGUgcGF0dGVybnMgY2FuIGRlZmluZSBkeW5hbWljIHBhdGggZmllbGRzIHVzaW5nIDxJbmxpbmVDb2RlIHNvdXJjZT17XCJ7fVwifSAvPiBzeW50YXguPC9zcGFuPlxuICAgIDxiciAvPlxuICAgIDxzcGFuPlBhdGggZmllbGRzIGNhbiB0aGVuIGJlIHJldHJpZXZlZCB3aXRoIDxJbmxpbmVDb2RlIHNvdXJjZT1cInJlcXVlc3QuUGF0aFZhbHVlKClcIiAvPi48L3NwYW4+XG4gICAgPENvZGVcbiAgICAgICAgbGFuZz1cImdvXCJcbiAgICAgICAgc291cmNlPXtgXG4gICAgICAgICAgICBwYWNrYWdlIG1haW5cblxuICAgICAgICAgICAgaW1wb3J0IChcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9yb3V0ZXNcIlxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3Njb3Blc1wiXG4gICAgICAgICAgICAgICAgXCJuZXQvaHR0cFwiXG4gICAgICAgICAgICApXG5cbiAgICAgICAgICAgIHZhciBfID0gcm91dGVzLlJvdXRle1xuICAgICAgICAgICAgICAgIFBhdHRlcm46IFwiR0VUIC97bmFtZX1cIixcbiAgICAgICAgICAgICAgICBIYW5kbGVyOiBmdW5jKF8gc2NvcGVzLlNjb3BlLCByZXF1ZXN0ICpodHRwLlJlcXVlc3QsIF8gaHR0cC5SZXNwb25zZVdyaXRlcikge1xuICAgICAgICAgICAgICAgICAgICBfID0gcmVxdWVzdC5QYXRoVmFsdWUoXCJuYW1lXCIpIC8vIFJlY2VpdmVzIHBhdGggZmllbGQgXCJuYW1lXCIuXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH1cbiAgICAgICAgYH1cbiAgICAvPlxuICAgIDxiciAvPlxuICAgIDxiciAvPlxuICAgIDxUaXRsZSB0ZXh0PVwiTWVzc2FnZXNcIiAvPlxuICAgIDxzcGFuPlVzZSA8SW5saW5lQ29kZSBzb3VyY2U9XCJpby5SZWFkQWxsKClcIiAvPiB0byByZXRyaWV2ZSBtZXNzYWdlcyBzZW50IGJ5IHRoZSBjbGllbnQuPC9zcGFuPlxuICAgIDxDb2RlXG4gICAgICAgIGxhbmc9XCJnb1wiXG4gICAgICAgIHNvdXJjZT17YFxuICAgICAgICAgICAgcGFja2FnZSBtYWluXG5cbiAgICAgICAgICAgIGltcG9ydCAoXG4gICAgICAgICAgICAgICAgXCJpb1wiXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvcm91dGVzXCJcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9zY29wZXNcIlxuICAgICAgICAgICAgICAgIFwibmV0L2h0dHBcIlxuICAgICAgICAgICAgKVxuXG4gICAgICAgICAgICB2YXIgXyA9IHJvdXRlcy5Sb3V0ZXtcbiAgICAgICAgICAgICAgICBQYXR0ZXJuOiBcIkdFVCAvXCIsXG4gICAgICAgICAgICAgICAgSGFuZGxlcjogZnVuYyhfIHNjb3Blcy5TY29wZSwgcmVxdWVzdCAqaHR0cC5SZXF1ZXN0LCBfIGh0dHAuUmVzcG9uc2VXcml0ZXIpIHtcbiAgICAgICAgICAgICAgICAgICAgXywgXyA9IGlvLlJlYWRBbGwocmVxdWVzdC5Cb2R5KSAvLyBSZWNlaXZlcyBtZXNzYWdlLlxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB9XG4gICAgICAgIGB9XG4gICAgLz5cbiAgICA8c3Bhbj5Vc2UgPElubGluZUNvZGUgc291cmNlPVwid3JpdGVyLldyaXRlKClcIiAvPiB0byBzZW5kIGEgbWVzc2FnZSB0byB0aGUgY2xpZW50Ljwvc3Bhbj5cbiAgICA8Q29kZVxuICAgICAgICBsYW5nPVwiZ29cIlxuICAgICAgICBzb3VyY2U9e2BcbiAgICAgICAgICAgIHBhY2thZ2UgbWFpblxuXG4gICAgICAgICAgICBpbXBvcnQgKFxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3JvdXRlc1wiXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvc2NvcGVzXCJcbiAgICAgICAgICAgICAgICBcIm5ldC9odHRwXCJcbiAgICAgICAgICAgIClcblxuICAgICAgICAgICAgdmFyIF8gPSByb3V0ZXMuUm91dGV7XG4gICAgICAgICAgICAgICAgUGF0dGVybjogXCJHRVQgL1wiLFxuICAgICAgICAgICAgICAgIEhhbmRsZXI6IGZ1bmMoXyBzY29wZXMuU2NvcGUsIF8gKmh0dHAuUmVxdWVzdCwgd3JpdGVyIGh0dHAuUmVzcG9uc2VXcml0ZXIpIHtcbiAgICAgICAgICAgICAgICAgICAgXywgXyA9IHdyaXRlci5Xcml0ZShbXWJ5dGUoXCJoZWxsb1wiKSkgLy8gU2VuZHMgbWVzc2FnZSBcImhlbGxvXCIuXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH1cbiAgICAgICAgYH1cbiAgICAvPlxuICAgIDxiciAvPlxuICAgIDxiciAvPlxuICAgIDxUaXRsZSB0ZXh0PVwiSGVhZGVycyBGaWVsZHMgJiBTdGF0dXNcIiAvPlxuICAgIDxzcGFuPlVzZSA8SW5saW5lQ29kZSBzb3VyY2U9XCJyZXF1ZXN0LkhlYWRlci5HZXQoKVwiIC8+IHRvIHJldHJpZXZlIGhlYWRlciBmaWVsZHMgc2VudCBieSB0aGUgY2xpZW50Ljwvc3Bhbj5cbiAgICA8Q29kZVxuICAgICAgICBsYW5nPVwiZ29cIlxuICAgICAgICBzb3VyY2U9e2BcbiAgICAgICAgICAgIHBhY2thZ2UgbWFpblxuXG4gICAgICAgICAgICBpbXBvcnQgKFxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3JvdXRlc1wiXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvc2NvcGVzXCJcbiAgICAgICAgICAgICAgICBcIm5ldC9odHRwXCJcbiAgICAgICAgICAgIClcblxuICAgICAgICAgICAgdmFyIF8gPSByb3V0ZXMuUm91dGV7XG4gICAgICAgICAgICAgICAgUGF0dGVybjogXCJHRVQgL1wiLFxuICAgICAgICAgICAgICAgIEhhbmRsZXI6IGZ1bmMoXyBzY29wZXMuU2NvcGUsIHJlcXVlc3QgKmh0dHAuUmVxdWVzdCwgXyBodHRwLlJlc3BvbnNlV3JpdGVyKSB7XG4gICAgICAgICAgICAgICAgICAgIF8gPSByZXF1ZXN0LkhlYWRlci5HZXQoXCJBY2NlcHRcIikgLy8gUmV0cmlldmVzIGhlYWRlciBmaWVsZCBcIkFjY2VwdFwiLlxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB9XG4gICAgICAgIGB9XG4gICAgLz5cbiAgICA8c3Bhbj5cbiAgICAgICAgVXNlIDxJbmxpbmVDb2RlIHNvdXJjZT1cIndyaXRlci5IZWFkZXIoKS5TZXQoKVwiIC8+IGFuZFxuICAgICAgICA8SW5saW5lQ29kZSBzb3VyY2U9XCJ3cml0ZXIuV3JpdGVIZWFkZXIoKVwiIC8+IHRvIHNlbmQgaGVhZGVyIGZpZWxkcyB0byB0aGUgY2xpZW50LlxuICAgIDwvc3Bhbj5cbiAgICA8Q29kZVxuICAgICAgICBsYW5nPVwiZ29cIlxuICAgICAgICBzb3VyY2U9e2BcbiAgICAgICAgICAgIHBhY2thZ2UgbWFpblxuXG4gICAgICAgICAgICBpbXBvcnQgKFxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3JvdXRlc1wiXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvc2NvcGVzXCJcbiAgICAgICAgICAgICAgICBcIm5ldC9odHRwXCJcbiAgICAgICAgICAgIClcblxuICAgICAgICAgICAgdmFyIF8gPSByb3V0ZXMuUm91dGV7XG4gICAgICAgICAgICAgICAgUGF0dGVybjogXCJHRVQgL1wiLFxuICAgICAgICAgICAgICAgIEhhbmRsZXI6IGZ1bmMoXyBzY29wZXMuU2NvcGUsIF8gKmh0dHAuUmVxdWVzdCwgd3JpdGVyIGh0dHAuUmVzcG9uc2VXcml0ZXIpIHtcbiAgICAgICAgICAgICAgICAgICAgd3JpdGVyLkhlYWRlcigpLlNldChcIkNvbnRlbnQtVHlwZVwiLCBcInRleHQvaHRtbFwiKSAvLyBTZXRzIGhlYWRlciBmaWVsZCBcIkNvbnRlbnQtVHlwZVwiIFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLy8gd2l0aCB2YWx1ZSBcInRleHQvaHRtbFwiLlxuICAgICAgICAgICAgICAgICAgICB3cml0ZXIuV3JpdGVIZWFkZXIoMjAwKSAgICAgICAgICAgICAgICAgICAgICAgICAgLy8gU2VuZHMgc3RhdHVzIDIwMCBhbmQgXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAvLyBoZWFkZXIgZmllbGRzIHRvIHRoZSBjbGllbnQuXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH1cbiAgICAgICAgYH1cbiAgICAvPlxuICAgIDxiciAvPlxuICAgIDxiciAvPlxuICAgIDxUaXRsZSB0ZXh0PVwiUXVlcmllc1wiIC8+XG4gICAgPHNwYW4+VXNlIDxJbmxpbmVDb2RlIHNvdXJjZT1cInJlcXVlc3QuVVJMLlF1ZXJ5KCkuR2V0KClcIiAvPiB0byByZXRyaWV2ZSBxdWVyeSBmaWVsZHMuPC9zcGFuPlxuICAgIDxDb2RlXG4gICAgICAgIGxhbmc9XCJnb1wiXG4gICAgICAgIHNvdXJjZT17YFxuICAgICAgICAgICAgcGFja2FnZSBtYWluXG5cbiAgICAgICAgICAgIGltcG9ydCAoXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvcm91dGVzXCJcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9zY29wZXNcIlxuICAgICAgICAgICAgICAgIFwibmV0L2h0dHBcIlxuICAgICAgICAgICAgKVxuXG4gICAgICAgICAgICB2YXIgXyA9IHJvdXRlcy5Sb3V0ZXtcbiAgICAgICAgICAgICAgICBQYXR0ZXJuOiBcIkdFVCAvXCIsXG4gICAgICAgICAgICAgICAgSGFuZGxlcjogZnVuYyhfIHNjb3Blcy5TY29wZSwgcmVxdWVzdCAqaHR0cC5SZXF1ZXN0LCBfIGh0dHAuUmVzcG9uc2VXcml0ZXIpIHtcbiAgICAgICAgICAgICAgICAgICAgXyA9IHJlcXVlc3QuVVJMLlF1ZXJ5KCkuR2V0KFwibmFtZVwiKSAvLyBSZXRyaWV2ZXMgcXVlcnkgZmllbGQgXCJuYW1lXCIuXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH1cbiAgICAgICAgYH1cbiAgICAvPlxuICAgIDxiciAvPlxuICAgIDxiciAvPlxuICAgIDxUaXRsZSB0ZXh0PVwiRm9ybXNcIiAvPlxuICAgIDxzcGFuPlxuICAgICAgICBVc2UgPElubGluZUNvZGUgc291cmNlPVwicmVjZWl2ZS5Gb3JtKClcIiAvPiB0byByZWNlaXZlIGNvbnRlbnQgYXMgbXVsdGlwYXJ0IGZvcm0gb3IgdXJsIGVuY29kZWQgZm9ybSB3aGVuIHVzaW5nXG4gICAgICAgIDxJbmxpbmVDb2RlIHNvdXJjZT1cIlBPU1RcIiAvPiBhbmQgPElubGluZUNvZGUgc291cmNlPVwiR0VUXCIgLz4gaHR0cCB2ZXJicy5cbiAgICA8L3NwYW4+XG4gICAgPENvZGVcbiAgICAgICAgbGFuZz1cImdvXCJcbiAgICAgICAgc291cmNlPXtgXG4gICAgICAgICAgICBwYWNrYWdlIG1haW5cblxuICAgICAgICAgICAgaW1wb3J0IChcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9yZWNlaXZlXCJcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9yb3V0ZXNcIlxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3Njb3Blc1wiXG4gICAgICAgICAgICAgICAgXCJuZXQvaHR0cFwiXG4gICAgICAgICAgICApXG5cbiAgICAgICAgICAgIHZhciBfID0gcm91dGVzLlJvdXRle1xuICAgICAgICAgICAgICAgIFBhdHRlcm46IFwiR0VUIC9cIixcbiAgICAgICAgICAgICAgICBIYW5kbGVyOiBmdW5jKF8gc2NvcGVzLlNjb3BlLCByZXF1ZXN0ICpodHRwLlJlcXVlc3QsIF8gaHR0cC5SZXNwb25zZVdyaXRlcikge1xuICAgICAgICAgICAgICAgICAgICB2YXIgZm9ybSBzdHJ1Y3QgeyAgICAgICAgICAgICAgICAvLyBDcmVhdGVzIGEgemVybyBpbml0aWFsaXplZCBmb3JtLlxuICAgICAgICAgICAgICAgICAgICAgICAgTmFtZSBzdHJpbmcgXFxgZm9ybTpcIm5hbWVcIlxcYFxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIF8gPSByZWNlaXZlLkZvcm0ocmVxdWVzdCwgJmZvcm0pIC8vIFJlY2VpdmVzIGRhdGEgaW50byBmb3JtLlxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB9XG4gICAgICAgIGB9XG4gICAgLz5cbiAgICA8VGlwPlxuICAgICAgICA8c3Bhbj5Gb3JtIHN0cnVjdHMgY2FuIGRlZmluZSBzbGljZXMgYW5kIGZpbGVzLjwvc3Bhbj5cbiAgICAgICAgPENvZGVcbiAgICAgICAgICAgIGxhbmc9XCJnb1wiXG4gICAgICAgICAgICBzb3VyY2U9e2BcbiAgICAgICAgICAgICAgICBwYWNrYWdlIG1haW5cblxuICAgICAgICAgICAgICAgIGltcG9ydCAoXG4gICAgICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3JlY2VpdmVcIlxuICAgICAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9yb3V0ZXNcIlxuICAgICAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9zY29wZXNcIlxuICAgICAgICAgICAgICAgICAgICBcIm1pbWUvbXVsdGlwYXJ0XCJcbiAgICAgICAgICAgICAgICAgICAgXCJuZXQvaHR0cFwiXG4gICAgICAgICAgICAgICAgKVxuXG4gICAgICAgICAgICAgICAgdmFyIF8gPSByb3V0ZXMuUm91dGV7XG4gICAgICAgICAgICAgICAgICAgIFBhdHRlcm46IFwiR0VUIC9cIixcbiAgICAgICAgICAgICAgICAgICAgSGFuZGxlcjogZnVuYyhfIHNjb3Blcy5TY29wZSwgcmVxdWVzdCAqaHR0cC5SZXF1ZXN0LCBfIGh0dHAuUmVzcG9uc2VXcml0ZXIpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhciBmb3JtIHN0cnVjdCB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgTmFtZSAgICAgc3RyaW5nICAgICAgICAgICAgICAgXFxgZm9ybTpcIm5hbWVcIlxcYFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIENvbW1lbnRzIFtdc3RyaW5nICAgICAgICAgICAgIFxcYGZvcm06XCJjb21tZW50c1wiXFxgIC8vIFNsaWNlIG9mIHN0cmluZ3MuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgRmlsZSAgICAgbXVsdGlwYXJ0LkZpbGVIZWFkZXIgXFxgZm9ybTpcImZpbGVcIlxcYCAgICAgLy8gRmlsZSBoYW5kbGVyLlxuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgXyA9IHJlY2VpdmUuRm9ybShyZXF1ZXN0LCAmZm9ybSkgLy8gUmVjZWl2ZXMgZGF0YSBpbnRvIGZvcm0uXG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgYH1cbiAgICAgICAgLz5cbiAgICAgICAgPHNwYW4+WW91IGNhbiBvcGVuIGFuZCByZWFkIHRoZSBmaWxlLjwvc3Bhbj5cbiAgICAgICAgPENvZGVcbiAgICAgICAgICAgIGxhbmc9XCJnb1wiXG4gICAgICAgICAgICBzb3VyY2U9e2BcbiAgICAgICAgICAgICAgICBzcmMsIF8gOj0gZm9ybS5GaWxlLk9wZW4oKVxuICAgICAgICAgICAgICAgIGRzdCwgXyA6PSBvcy5DcmVhdGUoXCJteS1maWxlLnR4dFwiKVxuICAgICAgICAgICAgICAgIGlvLkNvcHkoc3JjLCBkc3QpXG4gICAgICAgICAgICBgfVxuICAgICAgICAvPlxuICAgICAgICA8c3Bhbj5SZW1lbWJlciB0byBjbG9zZSB5b3VyIGZpbGVzLjwvc3Bhbj5cbiAgICAgICAgPENvZGVcbiAgICAgICAgICAgIGxhbmc9XCJnb1wiXG4gICAgICAgICAgICBzb3VyY2U9e2BcbiAgICAgICAgICAgICAgICBkZWZlciBzcmMuQ2xvc2UoKVxuICAgICAgICAgICAgICAgIGRlZmVyIGRzdC5DbG9zZSgpXG4gICAgICAgICAgICBgfVxuICAgICAgICAvPlxuICAgIDwvVGlwPlxuICAgIDxiciAvPlxuICAgIDxiciAvPlxuICAgIDxUaXRsZSB0ZXh0PVwiSnNvblwiIC8+XG4gICAgPHNwYW4+XG4gICAgICAgIFVzZSA8SW5saW5lQ29kZSBzb3VyY2U9XCJyZWNlaXZlLkpzb24oKVwiIC8+XG4gICAgICAgIHRvIHJlY2VpdmUgY29udGVudCBhcyBqc29uIHdoZW4gdXNpbmcgPElubGluZUNvZGUgc291cmNlPVwiUE9TVFwiIC8+XG4gICAgICAgIGFuZCA8SW5saW5lQ29kZSBzb3VyY2U9XCJQVVRcIiAvPiBodHRwIHZlcmJzIGFuZFxuICAgICAgICA8SW5saW5lQ29kZSBzb3VyY2U9XCJzZW5kLkpzb24oKVwiIC8+IHRvIHNlbmQganNvbiBjb250ZW50LlxuICAgIDwvc3Bhbj5cbiAgICA8Q29kZVxuICAgICAgICBsYW5nPVwiZ29cIlxuICAgICAgICBzb3VyY2U9e2BcbiAgICAgICAgICAgIHBhY2thZ2UgbWFpblxuXG4gICAgICAgICAgICBpbXBvcnQgKFxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3JlY2VpdmVcIlxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3JvdXRlc1wiXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvc2NvcGVzXCJcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9zZW5kXCJcbiAgICAgICAgICAgICAgICBcIm5ldC9odHRwXCJcbiAgICAgICAgICAgIClcblxuICAgICAgICAgICAgdHlwZSBHcmVldGluZ0RldGFpbHMgc3RydWN0IHsgICAvLyBEZWZpbmVzIGEgc3RydWN0IGluIHdoaWNoIHRvXG4gICAgICAgICAgICAgICAgTmFtZSBzdHJpbmcgXFxganNvbjpcIm5hbWVcIlxcYCAvLyBzdG9yZSB0aGUganNvbiBjb250ZW50LlxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB2YXIgXyA9IHJvdXRlcy5Sb3V0ZXtcbiAgICAgICAgICAgICAgICBQYXR0ZXJuOiBcIkdFVCAvXCIsXG4gICAgICAgICAgICAgICAgSGFuZGxlcjogZnVuYyhfIHNjb3Blcy5TY29wZSwgcmVxdWVzdCAqaHR0cC5SZXF1ZXN0LCB3cml0ZXIgaHR0cC5SZXNwb25zZVdyaXRlcikge1xuICAgICAgICAgICAgICAgICAgICB2YXIgZGV0YWlscyBHcmVldGluZ0RldGFpbHMgICAgICAgICAvLyBDcmVhdGVzIGEgemVybyB2YWx1ZS5cbiAgICAgICAgICAgICAgICAgICAgXyA9IHJlY2VpdmUuSnNvbihyZXF1ZXN0LCAmZGV0YWlscykgLy8gVW5tYXJzaGFscyB0aGUgY29udGVudCBpbnRvIGRldGFpbHMuXG4gICAgICAgICAgICAgICAgICAgIF8gPSBzZW5kLkpzb24od3JpdGVyLCBkZXRhaWxzKSAgICAgIC8vIFNlbmRzIGNvbnRlbnQgYmFjayBhcyBqc29uLlxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB9XG4gICAgICAgIGB9XG4gICAgLz5cbiAgICA8YnIgLz5cbiAgICA8YnIgLz5cbiAgICA8VGl0bGUgdGV4dD1cIkNvb2tpZXNcIiAvPlxuICAgIDxzcGFuPlxuICAgICAgICBVc2UgPElubGluZUNvZGUgc291cmNlPVwicmVjZWl2ZS5Db29raWUoKVwiIC8+IHRvIHJldHJpZXZlIGNvb2tpZXMgYW5kIDxJbmxpbmVDb2RlIHNvdXJjZT1cInNlbmQuQ29va2llKClcIiAvPiB0byBzZW5kXG4gICAgICAgIHRoZW0uXG4gICAgPC9zcGFuPlxuICAgIDxDb2RlXG4gICAgICAgIGxhbmc9XCJnb1wiXG4gICAgICAgIHNvdXJjZT17YFxuICAgICAgICAgICAgcGFja2FnZSBtYWluXG5cbiAgICAgICAgICAgIGltcG9ydCAoXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvcmVjZWl2ZVwiXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvcm91dGVzXCJcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9zY29wZXNcIlxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3NlbmRcIlxuICAgICAgICAgICAgICAgIFwibmV0L2h0dHBcIlxuICAgICAgICAgICAgKVxuXG4gICAgICAgICAgICB2YXIgXyA9IHJvdXRlcy5Sb3V0ZXtcbiAgICAgICAgICAgICAgICBQYXR0ZXJuOiBcIkdFVCAvXCIsXG4gICAgICAgICAgICAgICAgSGFuZGxlcjogZnVuYyhfIHNjb3Blcy5TY29wZSwgcmVxdWVzdCAqaHR0cC5SZXF1ZXN0LCB3cml0ZXIgaHR0cC5SZXNwb25zZVdyaXRlcikge1xuICAgICAgICAgICAgICAgICAgICBuaWNrbmFtZSwgXyA6PSByZWNlaXZlLkNvb2tpZShyZXF1ZXN0LCBcIm5pY2tuYW1lXCIpIC8vIFJldHJpZXZlcyBjb29raWUgXCJuaWNrbmFtZVwiLlxuICAgICAgICAgICAgICAgICAgICBzZW5kLkNvb2tpZSh3cml0ZXIsIFwibmlja25hbWVcIiwgbmlja25hbWUpICAgICAgICAgIC8vIFNlbmRzIGl0IGJhY2suXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH1cbiAgICAgICAgYH1cbiAgICAvPlxuICAgIDxiciAvPlxuICAgIDxiciAvPlxuICAgIDxUaXRsZSB0ZXh0PVwiU2Vzc2lvbiBJZFwiIC8+XG4gICAgPHNwYW4+XG4gICAgICAgIFVzZSA8SW5saW5lQ29kZSBzb3VyY2U9XCJuZWdvdGlhdGUuU2Vzc2lvbklkKClcIiAvPiB0byBuZWdvdGlhdGUgYSBzZXNzaW9uIGlkIHdpdGggdGhlIGNsaWVudC5cbiAgICA8L3NwYW4+XG4gICAgPENvZGVcbiAgICAgICAgbGFuZz1cImdvXCJcbiAgICAgICAgc291cmNlPXtgXG4gICAgICAgICAgICBwYWNrYWdlIG1haW5cblxuICAgICAgICAgICAgaW1wb3J0IChcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9uZWdvdGlhdGVcIlxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3JvdXRlc1wiXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvc2NvcGVzXCJcbiAgICAgICAgICAgICAgICBcIm5ldC9odHRwXCJcbiAgICAgICAgICAgIClcblxuICAgICAgICAgICAgdmFyIF8gPSByb3V0ZXMuUm91dGV7XG4gICAgICAgICAgICAgICAgUGF0dGVybjogXCJHRVQgL1wiLFxuICAgICAgICAgICAgICAgIEhhbmRsZXI6IGZ1bmMoXyBzY29wZXMuU2NvcGUsIHJlcXVlc3QgKmh0dHAuUmVxdWVzdCwgd3JpdGVyIGh0dHAuUmVzcG9uc2VXcml0ZXIpIHtcbiAgICAgICAgICAgICAgICAgICAgXywgXyA9IG5lZ290aWF0ZS5TZXNzaW9uSWQod3JpdGVyLCByZXF1ZXN0KSAvLyBOZWdvdGlhdGVzIHNlc3Npb24gaWQgYW5kIHJldHVybnMgaXQuXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH1cbiAgICAgICAgYH1cbiAgICAvPlxuICAgIDxOb3RlPlxuICAgICAgICA8c3Bhbj5UaGUgc2Vzc2lvbiBpZCBpcyByZXRyaWV2ZWQgZnJvbSB0aGUgY2xpZW504oCZcyA8SW5saW5lQ29kZSBzb3VyY2U9XCJzZXNzaW9uLWlkXCIgLz4gY29va2llLjwvc3Bhbj5cbiAgICAgICAgPGJyIC8+XG4gICAgICAgIDxzcGFuPlxuICAgICAgICAgICAgSWYgdGhlIGNsaWVudCBkb2VzbuKAmXQgcHJvdmlkZSBzdWNoIGNvb2tpZSwgPElubGluZUNvZGUgc291cmNlPVwibmVnb3RpYXRlLlNlc3Npb25JZCgpXCIgLz5cbiAgICAgICAgICAgIGNyZWF0ZXMgYSBuZXcgc2Vzc2lvbiBpZCBhbmQgc2VuZHMgdGhlIGNvb2tpZSB0byB0aGUgY2xpZW50LlxuICAgICAgICA8L3NwYW4+XG4gICAgICAgIDxDYXV0aW9uPlxuICAgICAgICAgICAgPHNwYW4+XG4gICAgICAgICAgICAgICAgU2Vzc2lvbiBpZCBtdXN0IGFsd2F5cyBiZSBuZWdvdGlhdGVkIGJlZm9yZSBpbnZva2luZ1xuICAgICAgICAgICAgICAgIDxJbmxpbmVDb2RlIHNvdXJjZT1cIndyaXRlci5Xcml0ZUhlYWRlcigpXCIgLz4uXG4gICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgIDwvQ2F1dGlvbj5cbiAgICA8L05vdGU+XG4gICAgPGJyIC8+XG4gICAgPGJyIC8+XG4gICAgPFRpdGxlIHRleHQ9XCJSZWRpcmVjdFwiIC8+XG4gICAgPHNwYW4+VXNlIDxJbmxpbmVDb2RlIHNvdXJjZT1cInNlbmQuVG9Mb2NhdGlvbigpXCIgLz4gdG8gcmVkaXJlY3QgdG8gYW5vdGhlciBwYWdlLjwvc3Bhbj5cblxuICAgIDxDb2RlXG4gICAgICAgIGxhbmc9XCJnb1wiXG4gICAgICAgIHNvdXJjZT17YFxuICAgICAgICAgICAgcGFja2FnZSBtYWluXG5cbiAgICAgICAgICAgIGltcG9ydCAoXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvcm91dGVzXCJcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9zY29wZXNcIlxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3NlbmRcIlxuICAgICAgICAgICAgICAgIFwibmV0L2h0dHBcIlxuICAgICAgICAgICAgKVxuXG4gICAgICAgICAgICB2YXIgXyA9IHJvdXRlcy5Sb3V0ZXtcbiAgICAgICAgICAgICAgICBQYXR0ZXJuOiBcIkdFVCAvXCIsXG4gICAgICAgICAgICAgICAgSGFuZGxlcjogZnVuYyhfIHNjb3Blcy5TY29wZSwgXyAqaHR0cC5SZXF1ZXN0LCB3cml0ZXIgaHR0cC5SZXNwb25zZVdyaXRlcikge1xuICAgICAgICAgICAgICAgICAgICBzZW5kLlRvTG9jYXRpb24od3JpdGVyLCBcIi9zb21lLW90aGVyLXBhZ2VcIikgLy8gU2VuZHMgY2xpZW50IHRvIHNvbWUtb3RoZXItcGFnZS5cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfVxuICAgICAgICBgfVxuICAgIC8+XG4gICAgeyNzbmlwcGV0IHJpZ2h0U2lkZWJhcih7IGJvZHkgfSl9XG4gICAgICAgIDxSaWdodFNpZGViYXJcbiAgICAgICAgICAgIHtib2R5fVxuICAgICAgICAgICAgaXRlbXM9e1tcbiAgICAgICAgICAgICAgICB7IHNoaWZ0OiAwLCB0ZXh0OiBcIkJhc2ljc1wiIH0sXG4gICAgICAgICAgICAgICAgeyBzaGlmdDogMCwgdGV4dDogXCJTZXJ2ZVwiIH0sXG4gICAgICAgICAgICAgICAgeyBzaGlmdDogMCwgdGV4dDogXCJQYXRoIEZpZWxkc1wiIH0sXG4gICAgICAgICAgICAgICAgeyBzaGlmdDogMCwgdGV4dDogXCJNZXNzYWdlc1wiIH0sXG4gICAgICAgICAgICAgICAgeyBzaGlmdDogMCwgdGV4dDogXCJIZWFkZXJzIEZpZWxkcyAmIFN0YXR1c1wiIH0sXG4gICAgICAgICAgICAgICAgeyBzaGlmdDogMCwgdGV4dDogXCJRdWVyaWVzXCIgfSxcbiAgICAgICAgICAgICAgICB7IHNoaWZ0OiAwLCB0ZXh0OiBcIkZvcm1zXCIgfSxcbiAgICAgICAgICAgICAgICB7IHNoaWZ0OiAwLCB0ZXh0OiBcIkpzb25cIiB9LFxuICAgICAgICAgICAgICAgIHsgc2hpZnQ6IDAsIHRleHQ6IFwiQ29va2llc1wiIH0sXG4gICAgICAgICAgICAgICAgeyBzaGlmdDogMCwgdGV4dDogXCJTZXNzaW9uIElkXCIgfSxcbiAgICAgICAgICAgICAgICB7IHNoaWZ0OiAwLCB0ZXh0OiBcIlJlZGlyZWN0XCIgfSxcbiAgICAgICAgICAgIF19XG4gICAgICAgIC8+XG4gICAgey9zbmlwcGV0fVxuICAgIHsjc25pcHBldCBmb290ZXIoKX1cbiAgICAgICAgPEZvb3RlclxuICAgICAgICAgICAgcHJldmlvdXM9e3sgbGFiZWw6IFwiR2V0IFN0YXJ0ZWRcIiwgaHJlZjogYmFzZShcIi9nZXRfc3RhcnRlZFwiLCB7IHByZWZpeCB9KSB9fVxuICAgICAgICAgICAgbmV4dD17eyBsYWJlbDogXCJXZWIgU29ja2V0c1wiLCBocmVmOiBiYXNlKFwiL3dlYl9zb2NrZXRzXCIsIHsgcHJlZml4IH0pIH19XG4gICAgICAgIC8+XG4gICAgey9zbmlwcGV0fVxuPC9QYWdlPlxuIl0sIm1hcHBpbmdzIjoiO3dMLEdBQUEsU0FBQUEsRUFBQUMsRUFBQUMsRUFBQSxDLFFBZUNDLEVBQUlGLEVBQUEsQyw2Q0FtWVMsY0FBWUEsRUFBQUcsSUFBQSxDQUNqQkMsRUFBQUosRUFBQSxDLFdBQ0ksT0FGb0JHLElBQUEsRUFBQSxDQUFKLEksRUFHVixNQUFBLENBQ0gsQ0FBRSxNQUFPLEVBQUcsS0FBTSxRQUFRLEVBQzFCLENBQUUsTUFBTyxFQUFHLEtBQU0sT0FBTyxFQUN6QixDQUFFLE1BQU8sRUFBRyxLQUFNLGFBQWEsRUFDL0IsQ0FBRSxNQUFPLEVBQUcsS0FBTSxVQUFVLEVBQzVCLENBQUUsTUFBTyxFQUFHLEtBQU0seUJBQXlCLEVBQzNDLENBQUUsTUFBTyxFQUFHLEtBQU0sU0FBUyxFQUMzQixDQUFFLE1BQU8sRUFBRyxLQUFNLE9BQU8sRUFDekIsQ0FBRSxNQUFPLEVBQUcsS0FBTSxNQUFNLEVBQ3hCLENBQUUsTUFBTyxFQUFHLEtBQU0sU0FBUyxFQUMzQixDQUFFLE1BQU8sRUFBRyxLQUFNLFlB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
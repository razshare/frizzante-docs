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
                        Handler: func(_ scopes.Scope, request *http.Request, writer http.ResponseWriter) {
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYmFzaWNzLmpzIiwibmFtZXMiOlsiQmFzaWNzIiwiJCRhbmNob3IiLCIkJHByb3BzIiwiUGFnZSIsIiQkYXJnMCIsIlJpZ2h0U2lkZWJhciIsIiQwIiwiJC5kZXJpdmVkIiwiYmFzZSIsIiQxIiwiRm9vdGVyIiwiVGl0bGUiLCJub2RlIiwiTm90ZSIsIm5vZGVfMSIsInNwYW4iLCJyb290IiwiYSIsIiQuc2libGluZyIsIiQuY2hpbGQiLCIkLmF0dHJpYnV0ZV9lZmZlY3QiLCJocmVmIiwiJC5yZXNldCIsIiQuYXBwZW5kIiwibm9kZV8yIiwic3Bhbl8xIiwibm9kZV8zIiwiSW5saW5lQ29kZSIsIm5vZGVfNCIsIkNvZGUiLCJub2RlXzUiLCJzcGFuXzIiLCJub2RlXzYiLCJzcGFuXzMiLCJub2RlXzciLCJub2RlXzgiLCJub2RlXzkiLCJzcGFuXzQiLCJub2RlXzEwIiwibm9kZV8xMSIsInNwYW5fNSIsIm5vZGVfMTIiLCJub2RlXzEzIiwibm9kZV8xNCIsInNwYW5fNiIsIm5vZGVfMTUiLCJub2RlXzE2Iiwic3Bhbl83Iiwibm9kZV8xNyIsIm5vZGVfMTgiLCJub2RlXzE5Iiwibm9kZV8yMCIsInNwYW5fOCIsIm5vZGVfMjEiLCJub2RlXzIyIiwibm9kZV8yMyIsInNwYW5fOSIsIm5vZGVfMjQiLCJub2RlXzI1Iiwibm9kZV8yNiIsIm5vZGVfMjciLCJUaXAiLCJub2RlXzI4Iiwibm9kZV8yOSIsIm5vZGVfMzAiLCJub2RlXzMxIiwibm9kZV8zMiIsInNwYW5fMTAiLCJub2RlXzMzIiwibm9kZV8zNCIsIm5vZGVfMzUiLCJub2RlXzM2Iiwibm9kZV8zNyIsIm5vZGVfMzgiLCJzcGFuXzExIiwibm9kZV8zOSIsIm5vZGVfNDAiLCJub2RlXzQxIiwibm9kZV80MiIsInNwYW5fMTIiLCJub2RlXzQzIiwibm9kZV80NCIsIm5vZGVfNDUiLCJzcGFuXzEzIiwiJC5maXJzdF9jaGlsZCIsImZyYWdtZW50XzUiLCJub2RlXzQ2Iiwic3Bhbl8xNCIsIm5vZGVfNDciLCJub2RlXzQ4IiwiQ2F1dGlvbiIsInNwYW5fMTUiLCJyb290XzIiLCJub2RlXzQ5Iiwibm9kZV81MCIsInNwYW5fMTYiLCJub2RlXzUxIiwibm9kZV81MiJdLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2xpYi92aWV3cy9iYXNpY3Muc3ZlbHRlIl0sInNvdXJjZXNDb250ZW50IjpbIjxzY3JpcHQgbGFuZz1cInRzXCI+XG4gICAgaW1wb3J0IENhdXRpb24gZnJvbSBcIiRsaWIvY29tcG9uZW50cy9jYXV0aW9uLnN2ZWx0ZVwiXG4gICAgaW1wb3J0IENvZGUgZnJvbSBcIiRsaWIvY29tcG9uZW50cy9jb2RlLnN2ZWx0ZVwiXG4gICAgaW1wb3J0IEZvb3RlciBmcm9tIFwiJGxpYi9jb21wb25lbnRzL2Zvb3Rlci5zdmVsdGVcIlxuICAgIGltcG9ydCBJbmxpbmVDb2RlIGZyb20gXCIkbGliL2NvbXBvbmVudHMvaW5saW5lX2NvZGUuc3ZlbHRlXCJcbiAgICBpbXBvcnQgTm90ZSBmcm9tIFwiJGxpYi9jb21wb25lbnRzL25vdGUuc3ZlbHRlXCJcbiAgICBpbXBvcnQgUGFnZSBmcm9tIFwiJGxpYi9jb21wb25lbnRzL3BhZ2Uuc3ZlbHRlXCJcbiAgICBpbXBvcnQgUmlnaHRTaWRlYmFyIGZyb20gXCIkbGliL2NvbXBvbmVudHMvcmlnaHRfc2lkZWJhci5zdmVsdGVcIlxuICAgIGltcG9ydCBUaXAgZnJvbSBcIiRsaWIvY29tcG9uZW50cy90aXAuc3ZlbHRlXCJcbiAgICBpbXBvcnQgVGl0bGUgZnJvbSBcIiRsaWIvY29tcG9uZW50cy90aXRsZS5zdmVsdGVcIlxuICAgIGltcG9ydCB7IGJhc2UgfSBmcm9tIFwiJGxpYi9zY3JpcHRzL3N0cmluZ3MvYmFzZVwiXG4gICAgaW1wb3J0IHsgaHJlZiB9IGZyb20gXCIkbGliL3NjcmlwdHMvd2ViL2hyZWYuc3ZlbHRlXCJcbiAgICBsZXQgeyBwcmVmaXggfSA9ICRwcm9wcygpXG48L3NjcmlwdD5cblxuPFBhZ2UgdGl0bGU9XCJCYXNpY3NcIiB7cHJlZml4fT5cbiAgICA8VGl0bGUgdGV4dD1cIkJhc2ljc1wiIC8+XG4gICAgPHNwYW4+IEFsbCBpbnRlcm5hbHMgb2YgdGhlIGZyYW1ld29yayBhcmUgZXhwb3NlZC4gPC9zcGFuPlxuICAgIDxiciAvPlxuICAgIDxzcGFuPiBZb3UgY2FuIG1vZGlmeSB0aGVzZSBpbnRlcm5hbHMsIGluIGZhY3QgaXQgaXMgaW50ZW5kZWQgZm9yIHlvdSB0byBkbyBzby4gPC9zcGFuPlxuICAgIDxOb3RlPlxuICAgICAgICA8c3Bhbj5cbiAgICAgICAgICAgIFlvdSBhcmUgYWxzbyB3ZWxjb21lIHRvIDxhIHsuLi5ocmVmKGJhc2UoXCIvY29udHJpYnV0aW5nXCIsIHsgcHJlZml4IH0pKX0+Y29udHJpYnV0ZTwvYT4gYmFjayBpZiB5b3UgY2FuLlxuICAgICAgICA8L3NwYW4+XG4gICAgPC9Ob3RlPlxuICAgIDxiciAvPlxuICAgIDxiciAvPlxuICAgIDxUaXRsZSB0ZXh0PVwiU2VydmVcIiAvPlxuICAgIDxzcGFuPlxuICAgICAgICBZb3UgY2FuIHN0YXJ0IGFuIGh0dHAgc2VydmVyIHdpdGggPElubGluZUNvZGUgc291cmNlPVwic2VydmVycy5TdGFydCgpXCIgLz4uXG4gICAgPC9zcGFuPlxuICAgIDxDb2RlXG4gICAgICAgIGxhbmc9XCJnb1wiXG4gICAgICAgIHNvdXJjZT17YFxuICAgICAgICAgICAgcGFja2FnZSBtYWluXG5cbiAgICAgICAgICAgIGltcG9ydCAoXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvcm91dGVzXCJcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9zY29wZXNcIlxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3NlcnZlcnNcIlxuICAgICAgICAgICAgICAgIFwibmV0L2h0dHBcIlxuICAgICAgICAgICAgKVxuXG4gICAgICAgICAgICB2YXIgXyA9IHNlcnZlcnMuU3RhcnQoc2VydmVycy5TdGFydE9wdGlvbnN7IC8vIFN0YXJ0cyBzZXJ2ZXIuXG4gICAgICAgICAgICAgICAgUm91dGVzOiBbXXJvdXRlcy5Sb3V0ZXtcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgICAgUGF0dGVybjogXCJHRVQgL1wiLCBcbiAgICAgICAgICAgICAgICAgICAgICAgIEhhbmRsZXI6IGZ1bmMoXyBzY29wZXMuU2NvcGUsIHJlcXVlc3QgKmh0dHAuUmVxdWVzdCwgd3JpdGVyIGh0dHAuUmVzcG9uc2VXcml0ZXIpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAvLyAtLS0+IEhhbmRsZSByZXF1ZXN0IGhlcmUuIDwtLS1cbiAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH0pXG4gICAgICAgIGB9XG4gICAgLz5cbiAgICA8YnIgLz5cbiAgICA8YnIgLz5cbiAgICA8VGl0bGUgdGV4dD1cIlBhdGggRmllbGRzXCIgLz5cbiAgICA8c3Bhbj5Sb3V0ZSBwYXR0ZXJucyBjYW4gZGVmaW5lIGR5bmFtaWMgcGF0aCBmaWVsZHMgdXNpbmcgPElubGluZUNvZGUgc291cmNlPXtcInt9XCJ9IC8+IHN5bnRheC48L3NwYW4+XG4gICAgPGJyIC8+XG4gICAgPHNwYW4+UGF0aCBmaWVsZHMgY2FuIHRoZW4gYmUgcmV0cmlldmVkIHdpdGggPElubGluZUNvZGUgc291cmNlPVwicmVxdWVzdC5QYXRoVmFsdWUoKVwiIC8+Ljwvc3Bhbj5cbiAgICA8Q29kZVxuICAgICAgICBsYW5nPVwiZ29cIlxuICAgICAgICBzb3VyY2U9e2BcbiAgICAgICAgICAgIHBhY2thZ2UgbWFpblxuXG4gICAgICAgICAgICBpbXBvcnQgKFxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3JvdXRlc1wiXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvc2NvcGVzXCJcbiAgICAgICAgICAgICAgICBcIm5ldC9odHRwXCJcbiAgICAgICAgICAgIClcblxuICAgICAgICAgICAgdmFyIF8gPSByb3V0ZXMuUm91dGV7XG4gICAgICAgICAgICAgICAgUGF0dGVybjogXCJHRVQgL3tuYW1lfVwiLFxuICAgICAgICAgICAgICAgIEhhbmRsZXI6IGZ1bmMoXyBzY29wZXMuU2NvcGUsIHJlcXVlc3QgKmh0dHAuUmVxdWVzdCwgXyBodHRwLlJlc3BvbnNlV3JpdGVyKSB7XG4gICAgICAgICAgICAgICAgICAgIF8gPSByZXF1ZXN0LlBhdGhWYWx1ZShcIm5hbWVcIikgLy8gUmVjZWl2ZXMgcGF0aCBmaWVsZCBcIm5hbWVcIi5cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfVxuICAgICAgICBgfVxuICAgIC8+XG4gICAgPGJyIC8+XG4gICAgPGJyIC8+XG4gICAgPFRpdGxlIHRleHQ9XCJNZXNzYWdlc1wiIC8+XG4gICAgPHNwYW4+VXNlIDxJbmxpbmVDb2RlIHNvdXJjZT1cImlvLlJlYWRBbGwoKVwiIC8+IHRvIHJldHJpZXZlIG1lc3NhZ2VzIHNlbnQgYnkgdGhlIGNsaWVudC48L3NwYW4+XG4gICAgPENvZGVcbiAgICAgICAgbGFuZz1cImdvXCJcbiAgICAgICAgc291cmNlPXtgXG4gICAgICAgICAgICBwYWNrYWdlIG1haW5cblxuICAgICAgICAgICAgaW1wb3J0IChcbiAgICAgICAgICAgICAgICBcImlvXCJcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9yb3V0ZXNcIlxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3Njb3Blc1wiXG4gICAgICAgICAgICAgICAgXCJuZXQvaHR0cFwiXG4gICAgICAgICAgICApXG5cbiAgICAgICAgICAgIHZhciBfID0gcm91dGVzLlJvdXRle1xuICAgICAgICAgICAgICAgIFBhdHRlcm46IFwiR0VUIC9cIixcbiAgICAgICAgICAgICAgICBIYW5kbGVyOiBmdW5jKF8gc2NvcGVzLlNjb3BlLCByZXF1ZXN0ICpodHRwLlJlcXVlc3QsIF8gaHR0cC5SZXNwb25zZVdyaXRlcikge1xuICAgICAgICAgICAgICAgICAgICBfLCBfID0gaW8uUmVhZEFsbChyZXF1ZXN0LkJvZHkpIC8vIFJlY2VpdmVzIG1lc3NhZ2UuXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH1cbiAgICAgICAgYH1cbiAgICAvPlxuICAgIDxzcGFuPlVzZSA8SW5saW5lQ29kZSBzb3VyY2U9XCJ3cml0ZXIuV3JpdGUoKVwiIC8+IHRvIHNlbmQgYSBtZXNzYWdlIHRvIHRoZSBjbGllbnQuPC9zcGFuPlxuICAgIDxDb2RlXG4gICAgICAgIGxhbmc9XCJnb1wiXG4gICAgICAgIHNvdXJjZT17YFxuICAgICAgICAgICAgcGFja2FnZSBtYWluXG5cbiAgICAgICAgICAgIGltcG9ydCAoXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvcm91dGVzXCJcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9zY29wZXNcIlxuICAgICAgICAgICAgICAgIFwibmV0L2h0dHBcIlxuICAgICAgICAgICAgKVxuXG4gICAgICAgICAgICB2YXIgXyA9IHJvdXRlcy5Sb3V0ZXtcbiAgICAgICAgICAgICAgICBQYXR0ZXJuOiBcIkdFVCAvXCIsXG4gICAgICAgICAgICAgICAgSGFuZGxlcjogZnVuYyhfIHNjb3Blcy5TY29wZSwgXyAqaHR0cC5SZXF1ZXN0LCB3cml0ZXIgaHR0cC5SZXNwb25zZVdyaXRlcikge1xuICAgICAgICAgICAgICAgICAgICBfLCBfID0gd3JpdGVyLldyaXRlKFtdYnl0ZShcImhlbGxvXCIpKSAvLyBTZW5kcyBtZXNzYWdlIFwiaGVsbG9cIi5cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfVxuICAgICAgICBgfVxuICAgIC8+XG4gICAgPGJyIC8+XG4gICAgPGJyIC8+XG4gICAgPFRpdGxlIHRleHQ9XCJIZWFkZXJzIEZpZWxkcyAmIFN0YXR1c1wiIC8+XG4gICAgPHNwYW4+VXNlIDxJbmxpbmVDb2RlIHNvdXJjZT1cInJlcXVlc3QuSGVhZGVyLkdldCgpXCIgLz4gdG8gcmV0cmlldmUgaGVhZGVyIGZpZWxkcyBzZW50IGJ5IHRoZSBjbGllbnQuPC9zcGFuPlxuICAgIDxDb2RlXG4gICAgICAgIGxhbmc9XCJnb1wiXG4gICAgICAgIHNvdXJjZT17YFxuICAgICAgICAgICAgcGFja2FnZSBtYWluXG5cbiAgICAgICAgICAgIGltcG9ydCAoXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvcm91dGVzXCJcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9zY29wZXNcIlxuICAgICAgICAgICAgICAgIFwibmV0L2h0dHBcIlxuICAgICAgICAgICAgKVxuXG4gICAgICAgICAgICB2YXIgXyA9IHJvdXRlcy5Sb3V0ZXtcbiAgICAgICAgICAgICAgICBQYXR0ZXJuOiBcIkdFVCAvXCIsXG4gICAgICAgICAgICAgICAgSGFuZGxlcjogZnVuYyhfIHNjb3Blcy5TY29wZSwgcmVxdWVzdCAqaHR0cC5SZXF1ZXN0LCBfIGh0dHAuUmVzcG9uc2VXcml0ZXIpIHtcbiAgICAgICAgICAgICAgICAgICAgXyA9IHJlcXVlc3QuSGVhZGVyLkdldChcIkFjY2VwdFwiKSAvLyBSZXRyaWV2ZXMgaGVhZGVyIGZpZWxkIFwiQWNjZXB0XCIuXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH1cbiAgICAgICAgYH1cbiAgICAvPlxuICAgIDxzcGFuPlxuICAgICAgICBVc2UgPElubGluZUNvZGUgc291cmNlPVwid3JpdGVyLkhlYWRlcigpLlNldCgpXCIgLz4gYW5kXG4gICAgICAgIDxJbmxpbmVDb2RlIHNvdXJjZT1cIndyaXRlci5Xcml0ZUhlYWRlcigpXCIgLz4gdG8gc2VuZCBoZWFkZXIgZmllbGRzIHRvIHRoZSBjbGllbnQuXG4gICAgPC9zcGFuPlxuICAgIDxDb2RlXG4gICAgICAgIGxhbmc9XCJnb1wiXG4gICAgICAgIHNvdXJjZT17YFxuICAgICAgICAgICAgcGFja2FnZSBtYWluXG5cbiAgICAgICAgICAgIGltcG9ydCAoXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvcm91dGVzXCJcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9zY29wZXNcIlxuICAgICAgICAgICAgICAgIFwibmV0L2h0dHBcIlxuICAgICAgICAgICAgKVxuXG4gICAgICAgICAgICB2YXIgXyA9IHJvdXRlcy5Sb3V0ZXtcbiAgICAgICAgICAgICAgICBQYXR0ZXJuOiBcIkdFVCAvXCIsXG4gICAgICAgICAgICAgICAgSGFuZGxlcjogZnVuYyhfIHNjb3Blcy5TY29wZSwgXyAqaHR0cC5SZXF1ZXN0LCB3cml0ZXIgaHR0cC5SZXNwb25zZVdyaXRlcikge1xuICAgICAgICAgICAgICAgICAgICB3cml0ZXIuSGVhZGVyKCkuU2V0KFwiQ29udGVudC1UeXBlXCIsIFwidGV4dC9odG1sXCIpIC8vIFNldHMgaGVhZGVyIGZpZWxkIFwiQ29udGVudC1UeXBlXCIgXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAvLyB3aXRoIHZhbHVlIFwidGV4dC9odG1sXCIuXG4gICAgICAgICAgICAgICAgICAgIHdyaXRlci5Xcml0ZUhlYWRlcigyMDApICAgICAgICAgICAgICAgICAgICAgICAgICAvLyBTZW5kcyBzdGF0dXMgMjAwIGFuZCBcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8vIGhlYWRlciBmaWVsZHMgdG8gdGhlIGNsaWVudC5cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfVxuICAgICAgICBgfVxuICAgIC8+XG4gICAgPGJyIC8+XG4gICAgPGJyIC8+XG4gICAgPFRpdGxlIHRleHQ9XCJRdWVyaWVzXCIgLz5cbiAgICA8c3Bhbj5Vc2UgPElubGluZUNvZGUgc291cmNlPVwicmVxdWVzdC5VUkwuUXVlcnkoKS5HZXQoKVwiIC8+IHRvIHJldHJpZXZlIHF1ZXJ5IGZpZWxkcy48L3NwYW4+XG4gICAgPENvZGVcbiAgICAgICAgbGFuZz1cImdvXCJcbiAgICAgICAgc291cmNlPXtgXG4gICAgICAgICAgICBwYWNrYWdlIG1haW5cblxuICAgICAgICAgICAgaW1wb3J0IChcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9yb3V0ZXNcIlxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3Njb3Blc1wiXG4gICAgICAgICAgICAgICAgXCJuZXQvaHR0cFwiXG4gICAgICAgICAgICApXG5cbiAgICAgICAgICAgIHZhciBfID0gcm91dGVzLlJvdXRle1xuICAgICAgICAgICAgICAgIFBhdHRlcm46IFwiR0VUIC9cIixcbiAgICAgICAgICAgICAgICBIYW5kbGVyOiBmdW5jKF8gc2NvcGVzLlNjb3BlLCByZXF1ZXN0ICpodHRwLlJlcXVlc3QsIF8gaHR0cC5SZXNwb25zZVdyaXRlcikge1xuICAgICAgICAgICAgICAgICAgICBfID0gcmVxdWVzdC5VUkwuUXVlcnkoKS5HZXQoXCJuYW1lXCIpIC8vIFJldHJpZXZlcyBxdWVyeSBmaWVsZCBcIm5hbWVcIi5cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfVxuICAgICAgICBgfVxuICAgIC8+XG4gICAgPGJyIC8+XG4gICAgPGJyIC8+XG4gICAgPFRpdGxlIHRleHQ9XCJGb3Jtc1wiIC8+XG4gICAgPHNwYW4+XG4gICAgICAgIFVzZSA8SW5saW5lQ29kZSBzb3VyY2U9XCJyZWNlaXZlLkZvcm0oKVwiIC8+IHRvIHJlY2VpdmUgY29udGVudCBhcyBtdWx0aXBhcnQgZm9ybSBvciB1cmwgZW5jb2RlZCBmb3JtIHdoZW4gdXNpbmdcbiAgICAgICAgPElubGluZUNvZGUgc291cmNlPVwiUE9TVFwiIC8+IGFuZCA8SW5saW5lQ29kZSBzb3VyY2U9XCJHRVRcIiAvPiBodHRwIHZlcmJzLlxuICAgIDwvc3Bhbj5cbiAgICA8Q29kZVxuICAgICAgICBsYW5nPVwiZ29cIlxuICAgICAgICBzb3VyY2U9e2BcbiAgICAgICAgICAgIHBhY2thZ2UgbWFpblxuXG4gICAgICAgICAgICBpbXBvcnQgKFxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3JlY2VpdmVcIlxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3JvdXRlc1wiXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvc2NvcGVzXCJcbiAgICAgICAgICAgICAgICBcIm5ldC9odHRwXCJcbiAgICAgICAgICAgIClcblxuICAgICAgICAgICAgdmFyIF8gPSByb3V0ZXMuUm91dGV7XG4gICAgICAgICAgICAgICAgUGF0dGVybjogXCJHRVQgL1wiLFxuICAgICAgICAgICAgICAgIEhhbmRsZXI6IGZ1bmMoXyBzY29wZXMuU2NvcGUsIHJlcXVlc3QgKmh0dHAuUmVxdWVzdCwgXyBodHRwLlJlc3BvbnNlV3JpdGVyKSB7XG4gICAgICAgICAgICAgICAgICAgIHZhciBmb3JtIHN0cnVjdCB7ICAgICAgICAgICAgICAgIC8vIENyZWF0ZXMgYSB6ZXJvIGluaXRpYWxpemVkIGZvcm0uXG4gICAgICAgICAgICAgICAgICAgICAgICBOYW1lIHN0cmluZyBcXGBmb3JtOlwibmFtZVwiXFxgXG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgXyA9IHJlY2VpdmUuRm9ybShyZXF1ZXN0LCAmZm9ybSkgLy8gUmVjZWl2ZXMgZGF0YSBpbnRvIGZvcm0uXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH1cbiAgICAgICAgYH1cbiAgICAvPlxuICAgIDxUaXA+XG4gICAgICAgIDxzcGFuPkZvcm0gc3RydWN0cyBjYW4gZGVmaW5lIHNsaWNlcyBhbmQgZmlsZXMuPC9zcGFuPlxuICAgICAgICA8Q29kZVxuICAgICAgICAgICAgbGFuZz1cImdvXCJcbiAgICAgICAgICAgIHNvdXJjZT17YFxuICAgICAgICAgICAgICAgIHBhY2thZ2UgbWFpblxuXG4gICAgICAgICAgICAgICAgaW1wb3J0IChcbiAgICAgICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvcmVjZWl2ZVwiXG4gICAgICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3JvdXRlc1wiXG4gICAgICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3Njb3Blc1wiXG4gICAgICAgICAgICAgICAgICAgIFwibWltZS9tdWx0aXBhcnRcIlxuICAgICAgICAgICAgICAgICAgICBcIm5ldC9odHRwXCJcbiAgICAgICAgICAgICAgICApXG5cbiAgICAgICAgICAgICAgICB2YXIgXyA9IHJvdXRlcy5Sb3V0ZXtcbiAgICAgICAgICAgICAgICAgICAgUGF0dGVybjogXCJHRVQgL1wiLFxuICAgICAgICAgICAgICAgICAgICBIYW5kbGVyOiBmdW5jKF8gc2NvcGVzLlNjb3BlLCByZXF1ZXN0ICpodHRwLlJlcXVlc3QsIF8gaHR0cC5SZXNwb25zZVdyaXRlcikge1xuICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGZvcm0gc3RydWN0IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBOYW1lICAgICBzdHJpbmcgICAgICAgICAgICAgICBcXGBmb3JtOlwibmFtZVwiXFxgXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgQ29tbWVudHMgW11zdHJpbmcgICAgICAgICAgICAgXFxgZm9ybTpcImNvbW1lbnRzXCJcXGAgLy8gU2xpY2Ugb2Ygc3RyaW5ncy5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBGaWxlICAgICBtdWx0aXBhcnQuRmlsZUhlYWRlciBcXGBmb3JtOlwiZmlsZVwiXFxgICAgICAvLyBGaWxlIGhhbmRsZXIuXG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICBfID0gcmVjZWl2ZS5Gb3JtKHJlcXVlc3QsICZmb3JtKSAvLyBSZWNlaXZlcyBkYXRhIGludG8gZm9ybS5cbiAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICBgfVxuICAgICAgICAvPlxuICAgICAgICA8c3Bhbj5Zb3UgY2FuIG9wZW4gYW5kIHJlYWQgdGhlIGZpbGUuPC9zcGFuPlxuICAgICAgICA8Q29kZVxuICAgICAgICAgICAgbGFuZz1cImdvXCJcbiAgICAgICAgICAgIHNvdXJjZT17YFxuICAgICAgICAgICAgICAgIHNyYywgXyA6PSBmb3JtLkZpbGUuT3BlbigpXG4gICAgICAgICAgICAgICAgZHN0LCBfIDo9IG9zLkNyZWF0ZShcIm15LWZpbGUudHh0XCIpXG4gICAgICAgICAgICAgICAgaW8uQ29weShzcmMsIGRzdClcbiAgICAgICAgICAgIGB9XG4gICAgICAgIC8+XG4gICAgICAgIDxzcGFuPlJlbWVtYmVyIHRvIGNsb3NlIHlvdXIgZmlsZXMuPC9zcGFuPlxuICAgICAgICA8Q29kZVxuICAgICAgICAgICAgbGFuZz1cImdvXCJcbiAgICAgICAgICAgIHNvdXJjZT17YFxuICAgICAgICAgICAgICAgIGRlZmVyIHNyYy5DbG9zZSgpXG4gICAgICAgICAgICAgICAgZGVmZXIgZHN0LkNsb3NlKClcbiAgICAgICAgICAgIGB9XG4gICAgICAgIC8+XG4gICAgPC9UaXA+XG4gICAgPGJyIC8+XG4gICAgPGJyIC8+XG4gICAgPFRpdGxlIHRleHQ9XCJKc29uXCIgLz5cbiAgICA8c3Bhbj5cbiAgICAgICAgVXNlIDxJbmxpbmVDb2RlIHNvdXJjZT1cInJlY2VpdmUuSnNvbigpXCIgLz5cbiAgICAgICAgdG8gcmVjZWl2ZSBjb250ZW50IGFzIGpzb24gd2hlbiB1c2luZyA8SW5saW5lQ29kZSBzb3VyY2U9XCJQT1NUXCIgLz5cbiAgICAgICAgYW5kIDxJbmxpbmVDb2RlIHNvdXJjZT1cIlBVVFwiIC8+IGh0dHAgdmVyYnMgYW5kXG4gICAgICAgIDxJbmxpbmVDb2RlIHNvdXJjZT1cInNlbmQuSnNvbigpXCIgLz4gdG8gc2VuZCBqc29uIGNvbnRlbnQuXG4gICAgPC9zcGFuPlxuICAgIDxDb2RlXG4gICAgICAgIGxhbmc9XCJnb1wiXG4gICAgICAgIHNvdXJjZT17YFxuICAgICAgICAgICAgcGFja2FnZSBtYWluXG5cbiAgICAgICAgICAgIGltcG9ydCAoXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvcmVjZWl2ZVwiXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvcm91dGVzXCJcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9zY29wZXNcIlxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3NlbmRcIlxuICAgICAgICAgICAgICAgIFwibmV0L2h0dHBcIlxuICAgICAgICAgICAgKVxuXG4gICAgICAgICAgICB0eXBlIEdyZWV0aW5nRGV0YWlscyBzdHJ1Y3QgeyAgIC8vIERlZmluZXMgYSBzdHJ1Y3QgaW4gd2hpY2ggdG9cbiAgICAgICAgICAgICAgICBOYW1lIHN0cmluZyBcXGBqc29uOlwibmFtZVwiXFxgIC8vIHN0b3JlIHRoZSBqc29uIGNvbnRlbnQuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIHZhciBfID0gcm91dGVzLlJvdXRle1xuICAgICAgICAgICAgICAgIFBhdHRlcm46IFwiR0VUIC9cIixcbiAgICAgICAgICAgICAgICBIYW5kbGVyOiBmdW5jKF8gc2NvcGVzLlNjb3BlLCByZXF1ZXN0ICpodHRwLlJlcXVlc3QsIHdyaXRlciBodHRwLlJlc3BvbnNlV3JpdGVyKSB7XG4gICAgICAgICAgICAgICAgICAgIHZhciBkZXRhaWxzIEdyZWV0aW5nRGV0YWlscyAgICAgICAgIC8vIENyZWF0ZXMgYSB6ZXJvIHZhbHVlLlxuICAgICAgICAgICAgICAgICAgICBfID0gcmVjZWl2ZS5Kc29uKHJlcXVlc3QsICZkZXRhaWxzKSAvLyBVbm1hcnNoYWxzIHRoZSBjb250ZW50IGludG8gZGV0YWlscy5cbiAgICAgICAgICAgICAgICAgICAgXyA9IHNlbmQuSnNvbih3cml0ZXIsIGRldGFpbHMpICAgICAgLy8gU2VuZHMgY29udGVudCBiYWNrIGFzIGpzb24uXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH1cbiAgICAgICAgYH1cbiAgICAvPlxuICAgIDxiciAvPlxuICAgIDxiciAvPlxuICAgIDxUaXRsZSB0ZXh0PVwiQ29va2llc1wiIC8+XG4gICAgPHNwYW4+XG4gICAgICAgIFVzZSA8SW5saW5lQ29kZSBzb3VyY2U9XCJyZWNlaXZlLkNvb2tpZSgpXCIgLz4gdG8gcmV0cmlldmUgY29va2llcyBhbmQgPElubGluZUNvZGUgc291cmNlPVwic2VuZC5Db29raWUoKVwiIC8+IHRvIHNlbmRcbiAgICAgICAgdGhlbS5cbiAgICA8L3NwYW4+XG4gICAgPENvZGVcbiAgICAgICAgbGFuZz1cImdvXCJcbiAgICAgICAgc291cmNlPXtgXG4gICAgICAgICAgICBwYWNrYWdlIG1haW5cblxuICAgICAgICAgICAgaW1wb3J0IChcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9yZWNlaXZlXCJcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9yb3V0ZXNcIlxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3Njb3Blc1wiXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvc2VuZFwiXG4gICAgICAgICAgICAgICAgXCJuZXQvaHR0cFwiXG4gICAgICAgICAgICApXG5cbiAgICAgICAgICAgIHZhciBfID0gcm91dGVzLlJvdXRle1xuICAgICAgICAgICAgICAgIFBhdHRlcm46IFwiR0VUIC9cIixcbiAgICAgICAgICAgICAgICBIYW5kbGVyOiBmdW5jKF8gc2NvcGVzLlNjb3BlLCByZXF1ZXN0ICpodHRwLlJlcXVlc3QsIHdyaXRlciBodHRwLlJlc3BvbnNlV3JpdGVyKSB7XG4gICAgICAgICAgICAgICAgICAgIG5pY2tuYW1lLCBfIDo9IHJlY2VpdmUuQ29va2llKHJlcXVlc3QsIFwibmlja25hbWVcIikgLy8gUmV0cmlldmVzIGNvb2tpZSBcIm5pY2tuYW1lXCIuXG4gICAgICAgICAgICAgICAgICAgIHNlbmQuQ29va2llKHdyaXRlciwgXCJuaWNrbmFtZVwiLCBuaWNrbmFtZSkgICAgICAgICAgLy8gU2VuZHMgaXQgYmFjay5cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfVxuICAgICAgICBgfVxuICAgIC8+XG4gICAgPGJyIC8+XG4gICAgPGJyIC8+XG4gICAgPFRpdGxlIHRleHQ9XCJTZXNzaW9uIElkXCIgLz5cbiAgICA8c3Bhbj5cbiAgICAgICAgVXNlIDxJbmxpbmVDb2RlIHNvdXJjZT1cIm5lZ290aWF0ZS5TZXNzaW9uSWQoKVwiIC8+IHRvIG5lZ290aWF0ZSBhIHNlc3Npb24gaWQgd2l0aCB0aGUgY2xpZW50LlxuICAgIDwvc3Bhbj5cbiAgICA8Q29kZVxuICAgICAgICBsYW5nPVwiZ29cIlxuICAgICAgICBzb3VyY2U9e2BcbiAgICAgICAgICAgIHBhY2thZ2UgbWFpblxuXG4gICAgICAgICAgICBpbXBvcnQgKFxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL25lZ290aWF0ZVwiXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvcm91dGVzXCJcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9zY29wZXNcIlxuICAgICAgICAgICAgICAgIFwibmV0L2h0dHBcIlxuICAgICAgICAgICAgKVxuXG4gICAgICAgICAgICB2YXIgXyA9IHJvdXRlcy5Sb3V0ZXtcbiAgICAgICAgICAgICAgICBQYXR0ZXJuOiBcIkdFVCAvXCIsXG4gICAgICAgICAgICAgICAgSGFuZGxlcjogZnVuYyhfIHNjb3Blcy5TY29wZSwgcmVxdWVzdCAqaHR0cC5SZXF1ZXN0LCB3cml0ZXIgaHR0cC5SZXNwb25zZVdyaXRlcikge1xuICAgICAgICAgICAgICAgICAgICBfLCBfID0gbmVnb3RpYXRlLlNlc3Npb25JZCh3cml0ZXIsIHJlcXVlc3QpIC8vIE5lZ290aWF0ZXMgc2Vzc2lvbiBpZCBhbmQgcmV0dXJucyBpdC5cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfVxuICAgICAgICBgfVxuICAgIC8+XG4gICAgPE5vdGU+XG4gICAgICAgIDxzcGFuPlRoZSBzZXNzaW9uIGlkIGlzIHJldHJpZXZlZCBmcm9tIHRoZSBjbGllbnTigJlzIDxJbmxpbmVDb2RlIHNvdXJjZT1cInNlc3Npb24taWRcIiAvPiBjb29raWUuPC9zcGFuPlxuICAgICAgICA8YnIgLz5cbiAgICAgICAgPHNwYW4+XG4gICAgICAgICAgICBJZiB0aGUgY2xpZW50IGRvZXNu4oCZdCBwcm92aWRlIHN1Y2ggY29va2llLCA8SW5saW5lQ29kZSBzb3VyY2U9XCJuZWdvdGlhdGUuU2Vzc2lvbklkKClcIiAvPlxuICAgICAgICAgICAgY3JlYXRlcyBhIG5ldyBzZXNzaW9uIGlkIGFuZCBzZW5kcyB0aGUgY29va2llIHRvIHRoZSBjbGllbnQuXG4gICAgICAgIDwvc3Bhbj5cbiAgICAgICAgPENhdXRpb24+XG4gICAgICAgICAgICA8c3Bhbj5cbiAgICAgICAgICAgICAgICBTZXNzaW9uIGlkIG11c3QgYWx3YXlzIGJlIG5lZ290aWF0ZWQgYmVmb3JlIGludm9raW5nXG4gICAgICAgICAgICAgICAgPElubGluZUNvZGUgc291cmNlPVwid3JpdGVyLldyaXRlSGVhZGVyKClcIiAvPi5cbiAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgPC9DYXV0aW9uPlxuICAgIDwvTm90ZT5cbiAgICA8YnIgLz5cbiAgICA8YnIgLz5cbiAgICA8VGl0bGUgdGV4dD1cIlJlZGlyZWN0XCIgLz5cbiAgICA8c3Bhbj5Vc2UgPElubGluZUNvZGUgc291cmNlPVwic2VuZC5Ub0xvY2F0aW9uKClcIiAvPiB0byByZWRpcmVjdCB0byBhbm90aGVyIHBhZ2UuPC9zcGFuPlxuXG4gICAgPENvZGVcbiAgICAgICAgbGFuZz1cImdvXCJcbiAgICAgICAgc291cmNlPXtgXG4gICAgICAgICAgICBwYWNrYWdlIG1haW5cblxuICAgICAgICAgICAgaW1wb3J0IChcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9yb3V0ZXNcIlxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3Njb3Blc1wiXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvc2VuZFwiXG4gICAgICAgICAgICAgICAgXCJuZXQvaHR0cFwiXG4gICAgICAgICAgICApXG5cbiAgICAgICAgICAgIHZhciBfID0gcm91dGVzLlJvdXRle1xuICAgICAgICAgICAgICAgIFBhdHRlcm46IFwiR0VUIC9cIixcbiAgICAgICAgICAgICAgICBIYW5kbGVyOiBmdW5jKF8gc2NvcGVzLlNjb3BlLCBfICpodHRwLlJlcXVlc3QsIHdyaXRlciBodHRwLlJlc3BvbnNlV3JpdGVyKSB7XG4gICAgICAgICAgICAgICAgICAgIHNlbmQuVG9Mb2NhdGlvbih3cml0ZXIsIFwiL3NvbWUtb3RoZXItcGFnZVwiKSAvLyBTZW5kcyBjbGllbnQgdG8gc29tZS1vdGhlci1wYWdlLlxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB9XG4gICAgICAgIGB9XG4gICAgLz5cbiAgICB7I3NuaXBwZXQgcmlnaHRTaWRlYmFyKHsgYm9keSB9KX1cbiAgICAgICAgPFJpZ2h0U2lkZWJhclxuICAgICAgICAgICAge2JvZHl9XG4gICAgICAgICAgICBpdGVtcz17W1xuICAgICAgICAgICAgICAgIHsgc2hpZnQ6IDAsIHRleHQ6IFwiQmFzaWNzXCIgfSxcbiAgICAgICAgICAgICAgICB7IHNoaWZ0OiAwLCB0ZXh0OiBcIlNlcnZlXCIgfSxcbiAgICAgICAgICAgICAgICB7IHNoaWZ0OiAwLCB0ZXh0OiBcIlBhdGggRmllbGRzXCIgfSxcbiAgICAgICAgICAgICAgICB7IHNoaWZ0OiAwLCB0ZXh0OiBcIk1lc3NhZ2VzXCIgfSxcbiAgICAgICAgICAgICAgICB7IHNoaWZ0OiAwLCB0ZXh0OiBcIkhlYWRlcnMgRmllbGRzICYgU3RhdHVzXCIgfSxcbiAgICAgICAgICAgICAgICB7IHNoaWZ0OiAwLCB0ZXh0OiBcIlF1ZXJpZXNcIiB9LFxuICAgICAgICAgICAgICAgIHsgc2hpZnQ6IDAsIHRleHQ6IFwiRm9ybXNcIiB9LFxuICAgICAgICAgICAgICAgIHsgc2hpZnQ6IDAsIHRleHQ6IFwiSnNvblwiIH0sXG4gICAgICAgICAgICAgICAgeyBzaGlmdDogMCwgdGV4dDogXCJDb29raWVzXCIgfSxcbiAgICAgICAgICAgICAgICB7IHNoaWZ0OiAwLCB0ZXh0OiBcIlNlc3Npb24gSWRcIiB9LFxuICAgICAgICAgICAgICAgIHsgc2hpZnQ6IDAsIHRleHQ6IFwiUmVkaXJlY3RcIiB9LFxuICAgICAgICAgICAgXX1cbiAgICAgICAgLz5cbiAgICB7L3NuaXBwZXR9XG4gICAgeyNzbmlwcGV0IGZvb3RlcigpfVxuICAgICAgICA8Rm9vdGVyXG4gICAgICAgICAgICBwcmV2aW91cz17eyBsYWJlbDogXCJHZXQgU3RhcnRlZFwiLCBocmVmOiBiYXNlKFwiL2dldF9zdGFydGVkXCIsIHsgcHJlZml4IH0pIH19XG4gICAgICAgICAgICBuZXh0PXt7IGxhYmVsOiBcIldlYiBTb2NrZXRzXCIsIGhyZWY6IGJhc2UoXCIvd2ViX3NvY2tldHNcIiwgeyBwcmVmaXggfSkgfX1cbiAgICAgICAgLz5cbiAgICB7L3NuaXBwZXR9XG48L1BhZ2U+XG4iXSwibWFwcGluZ3MiOiI7d0wsR0FBQSxTQUFBQSxFQUFBQyxFQUFBQyxFQUFBLEMsUUFlQ0MsRUFBSUYsRUFBQSxDLDZDQW1ZUyxjQUFZQSxFQUFBRyxJQUFBLENBQ2pCQyxFQUFBSixFQUFBLEMsV0FDSSxPQUZvQkcsSUFBQSxFQUFBLENBQUosSSxFQUdWLE1BQUEsQ0FDSCxDQUFFLE1BQU8sRUFBRyxLQUFNLFFBQVEsRUFDMUIsQ0FBRSxNQUFPLEVBQUcsS0FBTSxPQUFPLEVBQ3pCLENBQUUsTUFBTyxFQUFHLEtBQU0sYUFBYSxFQUMvQixDQUFFLE1BQU8sRUFBRyxLQUFNLFVBQVUsRUFDNUIsQ0FBRSxNQUFPLEVBQUcsS0FBTSx5QkFBeUIsRUFDM0MsQ0FBRSxNQUFPLEVBQUcsS0FBTSxTQUFTLEVBQzNCLENBQUUsTUFBTyxFQUFHLEtBQU0sT0FBTyxFQUN6QixDQUFFLE1BQU8sRUFBRyxLQUFNLE1BQU0sRUFDeEIsQ0FBRSxNQUFPLEVBQUcsS0FBTSxTQUFTLEVBQzNCLENBQUUsTUFBTyxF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
import{t as e}from"./code.js";import{B as t,E as n,G as r,J as i,K as a,O as o,P as s,R as c,W as l,Y as u,u as ee,z as d}from"./index-Ca3F-6L6.js";import{a as f,s as te}from"./navbar.js";import{t as ne}from"./caution.js";import{i as p,n as m,r as h,t as g}from"./title.js";import{t as _}from"./inline_code.js";import{t as re}from"./note.js";import{t as ie}from"./tip.js";var ae=o(`<span>You are also welcome to <a>contribute</a> back if you can.</span>`),oe=o(`<span>Form structs can define slices and files.</span> <!> <span>You can open and read the file.</span> <!> <span>Remember to close your files.</span> <!>`,1),se=o(`<span>Session id must always be negotiated before invoking <!>.</span>`),ce=o(`<span>The session id is retrieved from the client’s <!> cookie.</span> <br/> <span>If the client doesn’t provide such cookie, <!> creates a new session id and sends the cookie to the client.</span> <!>`,1),le=o(`<!> <span>All internals of the framework are exposed.</span> <br/> <span>You can modify these internals, in fact it is intended for you to do so.</span> <!> <br/> <br/> <!> <span>You can start an http server with <!>.</span> <!> <br/> <br/> <!> <span>Route patterns can define dynamic path fields using <!> syntax.</span> <br/> <span>Path fields can then be retrieved with <!>.</span> <!> <br/> <br/> <!> <span>Use <!> to retrieve messages sent by the client.</span> <!> <span>Use <!> to send a message to the client.</span> <!> <br/> <br/> <!> <span>Use <!> to retrieve header fields sent by the client.</span> <!> <span>Use <!> and <!> to send header fields to the client.</span> <!> <br/> <br/> <!> <span>Use <!> to retrieve query fields.</span> <!> <br/> <br/> <!> <span>Use <!> to receive content as multipart form or url encoded form when using <!> and <!> http verbs.</span> <!> <!> <br/> <br/> <!> <span>Use <!> to receive content as json when using <!> and <!> http verbs and <!> to send json content.</span> <!> <br/> <br/> <!> <span>Use <!> to retrieve cookies and <!> to send
        them.</span> <!> <br/> <br/> <!> <span>Use <!> to negotiate a session id with the client.</span> <!> <!> <br/> <br/> <!> <span>Use <!> to redirect to another page.</span> <!>`,1);function v(o,v){a(v,!0),h(o,{title:`Basics`,get prefix(){return v.prefix},rightSidebar:(e,t)=>{let n=()=>(t?.()).body;m(e,{get body(){return n()},items:[{shift:0,text:`Basics`},{shift:0,text:`Serve`},{shift:0,text:`Path Fields`},{shift:0,text:`Messages`},{shift:0,text:`Headers Fields & Status`},{shift:0,text:`Queries`},{shift:0,text:`Forms`},{shift:0,text:`Json`},{shift:0,text:`Cookies`},{shift:0,text:`Session Id`},{shift:0,text:`Redirect`}]})},footer:e=>{{let t=l(()=>({label:`Get Started`,href:f(`/get_started`,{prefix:v.prefix})})),n=l(()=>({label:`Web Sockets`,href:f(`/web_sockets`,{prefix:v.prefix})}));p(e,{get previous(){return s(t)},get next(){return s(n)}})}},children:(r,a)=>{var o=le(),s=d(o);g(s,{text:`Basics`});var l=t(s,8);re(l,{children:(e,r)=>{var a=ae();ee(t(c(a)),e=>({...e}),[()=>te(f(`/contributing`,{prefix:v.prefix}))]),i(),u(a),n(e,a)},$$slots:{default:!0}});var p=t(l,6);g(p,{text:`Serve`});var m=t(p,2);_(t(c(m)),{source:`servers.Start()`}),i(),u(m);var h=t(m,2);e(h,{lang:`go`,source:`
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
        `});var y=t(h,6);g(y,{text:`Path Fields`});var b=t(y,2);_(t(c(b)),{source:`{}`}),i(),u(b);var x=t(b,4);_(t(c(x)),{source:`request.PathValue()`}),i(),u(x);var ue=t(x,2);e(ue,{lang:`go`,source:`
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
        `});var S=t(ue,6);g(S,{text:`Messages`});var C=t(S,2);_(t(c(C)),{source:`io.ReadAll()`}),i(),u(C);var w=t(C,2);e(w,{lang:`go`,source:`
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
        `});var T=t(w,2);_(t(c(T)),{source:`writer.Write()`}),i(),u(T);var E=t(T,2);e(E,{lang:`go`,source:`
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
        `});var D=t(E,6);g(D,{text:`Headers Fields & Status`});var O=t(D,2);_(t(c(O)),{source:`request.Header.Get()`}),i(),u(O);var k=t(O,2);e(k,{lang:`go`,source:`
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
        `});var A=t(k,2),j=t(c(A));_(j,{source:`writer.Header().Set()`}),_(t(j,2),{source:`writer.WriteHeader()`}),i(),u(A);var M=t(A,2);e(M,{lang:`go`,source:`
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
        `});var N=t(M,6);g(N,{text:`Queries`});var P=t(N,2);_(t(c(P)),{source:`request.URL.Query().Get()`}),i(),u(P);var F=t(P,2);e(F,{lang:`go`,source:`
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
        `});var I=t(F,6);g(I,{text:`Forms`});var L=t(I,2),R=t(c(L));_(R,{source:`receive.Form()`});var z=t(R,2);_(z,{source:`POST`}),_(t(z,2),{source:`GET`}),i(),u(L);var B=t(L,2);e(B,{lang:`go`,source:`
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
        `});var V=t(B,2);ie(V,{children:(r,i)=>{var a=oe(),o=t(d(a),2);e(o,{lang:`go`,source:`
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
            `});var s=t(o,4);e(s,{lang:`go`,source:`
                src, _ := form.File.Open()
                dst, _ := os.Create("my-file.txt")
                io.Copy(src, dst)
            `}),e(t(s,4),{lang:`go`,source:`
                defer src.Close()
                defer dst.Close()
            `}),n(r,a)},$$slots:{default:!0}});var H=t(V,6);g(H,{text:`Json`});var U=t(H,2),W=t(c(U));_(W,{source:`receive.Json()`});var G=t(W,2);_(G,{source:`POST`});var K=t(G,2);_(K,{source:`PUT`}),_(t(K,2),{source:`send.Json()`}),i(),u(U);var q=t(U,2);e(q,{lang:`go`,source:`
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
        `});var J=t(q,6);g(J,{text:`Cookies`});var Y=t(J,2),X=t(c(Y));_(X,{source:`receive.Cookie()`}),_(t(X,2),{source:`send.Cookie()`}),i(),u(Y);var Z=t(Y,2);e(Z,{lang:`go`,source:`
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
        `});var de=t(Z,6);g(de,{text:`Session Id`});var Q=t(de,2);_(t(c(Q)),{source:`negotiate.SessionId()`}),i(),u(Q);var fe=t(Q,2);e(fe,{lang:`go`,source:`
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
        `});var pe=t(fe,2);re(pe,{children:(e,r)=>{var a=ce(),o=d(a);_(t(c(o)),{source:`session-id`}),i(),u(o);var s=t(o,4);_(t(c(s)),{source:`negotiate.SessionId()`}),i(),u(s),ne(t(s,2),{children:(e,r)=>{var a=se();_(t(c(a)),{source:`writer.WriteHeader()`}),i(),u(a),n(e,a)},$$slots:{default:!0}}),n(e,a)},$$slots:{default:!0}});var me=t(pe,6);g(me,{text:`Redirect`});var $=t(me,2);_(t(c($)),{source:`send.ToLocation()`}),i(),u($),e(t($,2),{lang:`go`,source:`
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
        `}),n(r,o)},$$slots:{rightSidebar:!0,footer:!0,default:!0}}),r()}export{v as default};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYmFzaWNzLmpzIiwibmFtZXMiOltdLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2xpYi92aWV3cy9iYXNpY3Muc3ZlbHRlIl0sInNvdXJjZXNDb250ZW50IjpbIjxzY3JpcHQgbGFuZz1cInRzXCI+XG4gICAgaW1wb3J0IENhdXRpb24gZnJvbSBcIiRsaWIvY29tcG9uZW50cy9jYXV0aW9uLnN2ZWx0ZVwiXG4gICAgaW1wb3J0IENvZGUgZnJvbSBcIiRsaWIvY29tcG9uZW50cy9jb2RlLnN2ZWx0ZVwiXG4gICAgaW1wb3J0IEZvb3RlciBmcm9tIFwiJGxpYi9jb21wb25lbnRzL2Zvb3Rlci5zdmVsdGVcIlxuICAgIGltcG9ydCBJbmxpbmVDb2RlIGZyb20gXCIkbGliL2NvbXBvbmVudHMvaW5saW5lX2NvZGUuc3ZlbHRlXCJcbiAgICBpbXBvcnQgTm90ZSBmcm9tIFwiJGxpYi9jb21wb25lbnRzL25vdGUuc3ZlbHRlXCJcbiAgICBpbXBvcnQgUGFnZSBmcm9tIFwiJGxpYi9jb21wb25lbnRzL3BhZ2Uuc3ZlbHRlXCJcbiAgICBpbXBvcnQgUmlnaHRTaWRlYmFyIGZyb20gXCIkbGliL2NvbXBvbmVudHMvcmlnaHRfc2lkZWJhci5zdmVsdGVcIlxuICAgIGltcG9ydCBUaXAgZnJvbSBcIiRsaWIvY29tcG9uZW50cy90aXAuc3ZlbHRlXCJcbiAgICBpbXBvcnQgVGl0bGUgZnJvbSBcIiRsaWIvY29tcG9uZW50cy90aXRsZS5zdmVsdGVcIlxuICAgIGltcG9ydCB7IGJhc2UgfSBmcm9tIFwiJGxpYi9zY3JpcHRzL3N0cmluZ3MvYmFzZVwiXG4gICAgaW1wb3J0IHsgaHJlZiB9IGZyb20gXCIkbGliL3NjcmlwdHMvd2ViL2hyZWYuc3ZlbHRlXCJcbiAgICBsZXQgeyBwcmVmaXggfSA9ICRwcm9wcygpXG48L3NjcmlwdD5cblxuPFBhZ2UgdGl0bGU9XCJCYXNpY3NcIiB7cHJlZml4fT5cbiAgICA8VGl0bGUgdGV4dD1cIkJhc2ljc1wiIC8+XG4gICAgPHNwYW4+IEFsbCBpbnRlcm5hbHMgb2YgdGhlIGZyYW1ld29yayBhcmUgZXhwb3NlZC4gPC9zcGFuPlxuICAgIDxiciAvPlxuICAgIDxzcGFuPiBZb3UgY2FuIG1vZGlmeSB0aGVzZSBpbnRlcm5hbHMsIGluIGZhY3QgaXQgaXMgaW50ZW5kZWQgZm9yIHlvdSB0byBkbyBzby4gPC9zcGFuPlxuICAgIDxOb3RlPlxuICAgICAgICA8c3Bhbj5cbiAgICAgICAgICAgIFlvdSBhcmUgYWxzbyB3ZWxjb21lIHRvIDxhIHsuLi5ocmVmKGJhc2UoXCIvY29udHJpYnV0aW5nXCIsIHsgcHJlZml4IH0pKX0+Y29udHJpYnV0ZTwvYT4gYmFjayBpZiB5b3UgY2FuLlxuICAgICAgICA8L3NwYW4+XG4gICAgPC9Ob3RlPlxuICAgIDxiciAvPlxuICAgIDxiciAvPlxuICAgIDxUaXRsZSB0ZXh0PVwiU2VydmVcIiAvPlxuICAgIDxzcGFuPlxuICAgICAgICBZb3UgY2FuIHN0YXJ0IGFuIGh0dHAgc2VydmVyIHdpdGggPElubGluZUNvZGUgc291cmNlPVwic2VydmVycy5TdGFydCgpXCIgLz4uXG4gICAgPC9zcGFuPlxuICAgIDxDb2RlXG4gICAgICAgIGxhbmc9XCJnb1wiXG4gICAgICAgIHNvdXJjZT17YFxuICAgICAgICAgICAgcGFja2FnZSBtYWluXG5cbiAgICAgICAgICAgIGltcG9ydCAoXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvcm91dGVzXCJcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9zY29wZXNcIlxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3NlcnZlcnNcIlxuICAgICAgICAgICAgICAgIFwibmV0L2h0dHBcIlxuICAgICAgICAgICAgKVxuXG4gICAgICAgICAgICB2YXIgXyA9IHNlcnZlcnMuU3RhcnQoc2VydmVycy5TdGFydE9wdGlvbnN7IC8vIFN0YXJ0cyBzZXJ2ZXIuXG4gICAgICAgICAgICAgICAgUm91dGVzOiBbXXJvdXRlcy5Sb3V0ZXtcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgICAgUGF0dGVybjogXCJHRVQgL1wiLCBcbiAgICAgICAgICAgICAgICAgICAgICAgIEhhbmRsZXI6IGZ1bmMoXyBzY29wZXMuU2NvcGUsIHJlcXVlc3QgKmh0dHAuUmVxdWVzdCwgd3JpdGVyIGh0dHAuUmVzcG9uc2VXcml0ZXIpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAvLyAtLS0+IEhhbmRsZSByZXF1ZXN0IGhlcmUuIDwtLS1cbiAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH0pXG4gICAgICAgIGB9XG4gICAgLz5cbiAgICA8YnIgLz5cbiAgICA8YnIgLz5cbiAgICA8VGl0bGUgdGV4dD1cIlBhdGggRmllbGRzXCIgLz5cbiAgICA8c3Bhbj5Sb3V0ZSBwYXR0ZXJucyBjYW4gZGVmaW5lIGR5bmFtaWMgcGF0aCBmaWVsZHMgdXNpbmcgPElubGluZUNvZGUgc291cmNlPXtcInt9XCJ9IC8+IHN5bnRheC48L3NwYW4+XG4gICAgPGJyIC8+XG4gICAgPHNwYW4+UGF0aCBmaWVsZHMgY2FuIHRoZW4gYmUgcmV0cmlldmVkIHdpdGggPElubGluZUNvZGUgc291cmNlPVwicmVxdWVzdC5QYXRoVmFsdWUoKVwiIC8+Ljwvc3Bhbj5cbiAgICA8Q29kZVxuICAgICAgICBsYW5nPVwiZ29cIlxuICAgICAgICBzb3VyY2U9e2BcbiAgICAgICAgICAgIHBhY2thZ2UgbWFpblxuXG4gICAgICAgICAgICBpbXBvcnQgKFxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3JvdXRlc1wiXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvc2NvcGVzXCJcbiAgICAgICAgICAgICAgICBcIm5ldC9odHRwXCJcbiAgICAgICAgICAgIClcblxuICAgICAgICAgICAgdmFyIF8gPSByb3V0ZXMuUm91dGV7XG4gICAgICAgICAgICAgICAgUGF0dGVybjogXCJHRVQgL3tuYW1lfVwiLFxuICAgICAgICAgICAgICAgIEhhbmRsZXI6IGZ1bmMoXyBzY29wZXMuU2NvcGUsIHJlcXVlc3QgKmh0dHAuUmVxdWVzdCwgXyBodHRwLlJlc3BvbnNlV3JpdGVyKSB7XG4gICAgICAgICAgICAgICAgICAgIF8gPSByZXF1ZXN0LlBhdGhWYWx1ZShcIm5hbWVcIikgLy8gUmVjZWl2ZXMgcGF0aCBmaWVsZCBcIm5hbWVcIi5cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfVxuICAgICAgICBgfVxuICAgIC8+XG4gICAgPGJyIC8+XG4gICAgPGJyIC8+XG4gICAgPFRpdGxlIHRleHQ9XCJNZXNzYWdlc1wiIC8+XG4gICAgPHNwYW4+VXNlIDxJbmxpbmVDb2RlIHNvdXJjZT1cImlvLlJlYWRBbGwoKVwiIC8+IHRvIHJldHJpZXZlIG1lc3NhZ2VzIHNlbnQgYnkgdGhlIGNsaWVudC48L3NwYW4+XG4gICAgPENvZGVcbiAgICAgICAgbGFuZz1cImdvXCJcbiAgICAgICAgc291cmNlPXtgXG4gICAgICAgICAgICBwYWNrYWdlIG1haW5cblxuICAgICAgICAgICAgaW1wb3J0IChcbiAgICAgICAgICAgICAgICBcImlvXCJcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9yb3V0ZXNcIlxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3Njb3Blc1wiXG4gICAgICAgICAgICAgICAgXCJuZXQvaHR0cFwiXG4gICAgICAgICAgICApXG5cbiAgICAgICAgICAgIHZhciBfID0gcm91dGVzLlJvdXRle1xuICAgICAgICAgICAgICAgIFBhdHRlcm46IFwiR0VUIC9cIixcbiAgICAgICAgICAgICAgICBIYW5kbGVyOiBmdW5jKF8gc2NvcGVzLlNjb3BlLCByZXF1ZXN0ICpodHRwLlJlcXVlc3QsIF8gaHR0cC5SZXNwb25zZVdyaXRlcikge1xuICAgICAgICAgICAgICAgICAgICBfLCBfID0gaW8uUmVhZEFsbChyZXF1ZXN0LkJvZHkpIC8vIFJlY2VpdmVzIG1lc3NhZ2UuXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH1cbiAgICAgICAgYH1cbiAgICAvPlxuICAgIDxzcGFuPlVzZSA8SW5saW5lQ29kZSBzb3VyY2U9XCJ3cml0ZXIuV3JpdGUoKVwiIC8+IHRvIHNlbmQgYSBtZXNzYWdlIHRvIHRoZSBjbGllbnQuPC9zcGFuPlxuICAgIDxDb2RlXG4gICAgICAgIGxhbmc9XCJnb1wiXG4gICAgICAgIHNvdXJjZT17YFxuICAgICAgICAgICAgcGFja2FnZSBtYWluXG5cbiAgICAgICAgICAgIGltcG9ydCAoXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvcm91dGVzXCJcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9zY29wZXNcIlxuICAgICAgICAgICAgICAgIFwibmV0L2h0dHBcIlxuICAgICAgICAgICAgKVxuXG4gICAgICAgICAgICB2YXIgXyA9IHJvdXRlcy5Sb3V0ZXtcbiAgICAgICAgICAgICAgICBQYXR0ZXJuOiBcIkdFVCAvXCIsXG4gICAgICAgICAgICAgICAgSGFuZGxlcjogZnVuYyhfIHNjb3Blcy5TY29wZSwgXyAqaHR0cC5SZXF1ZXN0LCB3cml0ZXIgaHR0cC5SZXNwb25zZVdyaXRlcikge1xuICAgICAgICAgICAgICAgICAgICBfLCBfID0gd3JpdGVyLldyaXRlKFtdYnl0ZShcImhlbGxvXCIpKSAvLyBTZW5kcyBtZXNzYWdlIFwiaGVsbG9cIi5cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfVxuICAgICAgICBgfVxuICAgIC8+XG4gICAgPGJyIC8+XG4gICAgPGJyIC8+XG4gICAgPFRpdGxlIHRleHQ9XCJIZWFkZXJzIEZpZWxkcyAmIFN0YXR1c1wiIC8+XG4gICAgPHNwYW4+VXNlIDxJbmxpbmVDb2RlIHNvdXJjZT1cInJlcXVlc3QuSGVhZGVyLkdldCgpXCIgLz4gdG8gcmV0cmlldmUgaGVhZGVyIGZpZWxkcyBzZW50IGJ5IHRoZSBjbGllbnQuPC9zcGFuPlxuICAgIDxDb2RlXG4gICAgICAgIGxhbmc9XCJnb1wiXG4gICAgICAgIHNvdXJjZT17YFxuICAgICAgICAgICAgcGFja2FnZSBtYWluXG5cbiAgICAgICAgICAgIGltcG9ydCAoXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvcm91dGVzXCJcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9zY29wZXNcIlxuICAgICAgICAgICAgICAgIFwibmV0L2h0dHBcIlxuICAgICAgICAgICAgKVxuXG4gICAgICAgICAgICB2YXIgXyA9IHJvdXRlcy5Sb3V0ZXtcbiAgICAgICAgICAgICAgICBQYXR0ZXJuOiBcIkdFVCAvXCIsXG4gICAgICAgICAgICAgICAgSGFuZGxlcjogZnVuYyhfIHNjb3Blcy5TY29wZSwgcmVxdWVzdCAqaHR0cC5SZXF1ZXN0LCBfIGh0dHAuUmVzcG9uc2VXcml0ZXIpIHtcbiAgICAgICAgICAgICAgICAgICAgXyA9IHJlcXVlc3QuSGVhZGVyLkdldChcIkFjY2VwdFwiKSAvLyBSZXRyaWV2ZXMgaGVhZGVyIGZpZWxkIFwiQWNjZXB0XCIuXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH1cbiAgICAgICAgYH1cbiAgICAvPlxuICAgIDxzcGFuPlxuICAgICAgICBVc2UgPElubGluZUNvZGUgc291cmNlPVwid3JpdGVyLkhlYWRlcigpLlNldCgpXCIgLz4gYW5kXG4gICAgICAgIDxJbmxpbmVDb2RlIHNvdXJjZT1cIndyaXRlci5Xcml0ZUhlYWRlcigpXCIgLz4gdG8gc2VuZCBoZWFkZXIgZmllbGRzIHRvIHRoZSBjbGllbnQuXG4gICAgPC9zcGFuPlxuICAgIDxDb2RlXG4gICAgICAgIGxhbmc9XCJnb1wiXG4gICAgICAgIHNvdXJjZT17YFxuICAgICAgICAgICAgcGFja2FnZSBtYWluXG5cbiAgICAgICAgICAgIGltcG9ydCAoXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvcm91dGVzXCJcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9zY29wZXNcIlxuICAgICAgICAgICAgICAgIFwibmV0L2h0dHBcIlxuICAgICAgICAgICAgKVxuXG4gICAgICAgICAgICB2YXIgXyA9IHJvdXRlcy5Sb3V0ZXtcbiAgICAgICAgICAgICAgICBQYXR0ZXJuOiBcIkdFVCAvXCIsXG4gICAgICAgICAgICAgICAgSGFuZGxlcjogZnVuYyhfIHNjb3Blcy5TY29wZSwgXyAqaHR0cC5SZXF1ZXN0LCB3cml0ZXIgaHR0cC5SZXNwb25zZVdyaXRlcikge1xuICAgICAgICAgICAgICAgICAgICB3cml0ZXIuSGVhZGVyKCkuU2V0KFwiQ29udGVudC1UeXBlXCIsIFwidGV4dC9odG1sXCIpIC8vIFNldHMgaGVhZGVyIGZpZWxkIFwiQ29udGVudC1UeXBlXCIgXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAvLyB3aXRoIHZhbHVlIFwidGV4dC9odG1sXCIuXG4gICAgICAgICAgICAgICAgICAgIHdyaXRlci5Xcml0ZUhlYWRlcigyMDApICAgICAgICAgICAgICAgICAgICAgICAgICAvLyBTZW5kcyBzdGF0dXMgMjAwIGFuZCBcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8vIGhlYWRlciBmaWVsZHMgdG8gdGhlIGNsaWVudC5cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfVxuICAgICAgICBgfVxuICAgIC8+XG4gICAgPGJyIC8+XG4gICAgPGJyIC8+XG4gICAgPFRpdGxlIHRleHQ9XCJRdWVyaWVzXCIgLz5cbiAgICA8c3Bhbj5Vc2UgPElubGluZUNvZGUgc291cmNlPVwicmVxdWVzdC5VUkwuUXVlcnkoKS5HZXQoKVwiIC8+IHRvIHJldHJpZXZlIHF1ZXJ5IGZpZWxkcy48L3NwYW4+XG4gICAgPENvZGVcbiAgICAgICAgbGFuZz1cImdvXCJcbiAgICAgICAgc291cmNlPXtgXG4gICAgICAgICAgICBwYWNrYWdlIG1haW5cblxuICAgICAgICAgICAgaW1wb3J0IChcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9yb3V0ZXNcIlxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3Njb3Blc1wiXG4gICAgICAgICAgICAgICAgXCJuZXQvaHR0cFwiXG4gICAgICAgICAgICApXG5cbiAgICAgICAgICAgIHZhciBfID0gcm91dGVzLlJvdXRle1xuICAgICAgICAgICAgICAgIFBhdHRlcm46IFwiR0VUIC9cIixcbiAgICAgICAgICAgICAgICBIYW5kbGVyOiBmdW5jKF8gc2NvcGVzLlNjb3BlLCByZXF1ZXN0ICpodHRwLlJlcXVlc3QsIF8gaHR0cC5SZXNwb25zZVdyaXRlcikge1xuICAgICAgICAgICAgICAgICAgICBfID0gcmVxdWVzdC5VUkwuUXVlcnkoKS5HZXQoXCJuYW1lXCIpIC8vIFJldHJpZXZlcyBxdWVyeSBmaWVsZCBcIm5hbWVcIi5cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfVxuICAgICAgICBgfVxuICAgIC8+XG4gICAgPGJyIC8+XG4gICAgPGJyIC8+XG4gICAgPFRpdGxlIHRleHQ9XCJGb3Jtc1wiIC8+XG4gICAgPHNwYW4+XG4gICAgICAgIFVzZSA8SW5saW5lQ29kZSBzb3VyY2U9XCJyZWNlaXZlLkZvcm0oKVwiIC8+IHRvIHJlY2VpdmUgY29udGVudCBhcyBtdWx0aXBhcnQgZm9ybSBvciB1cmwgZW5jb2RlZCBmb3JtIHdoZW4gdXNpbmdcbiAgICAgICAgPElubGluZUNvZGUgc291cmNlPVwiUE9TVFwiIC8+IGFuZCA8SW5saW5lQ29kZSBzb3VyY2U9XCJHRVRcIiAvPiBodHRwIHZlcmJzLlxuICAgIDwvc3Bhbj5cbiAgICA8Q29kZVxuICAgICAgICBsYW5nPVwiZ29cIlxuICAgICAgICBzb3VyY2U9e2BcbiAgICAgICAgICAgIHBhY2thZ2UgbWFpblxuXG4gICAgICAgICAgICBpbXBvcnQgKFxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3JlY2VpdmVcIlxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3JvdXRlc1wiXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvc2NvcGVzXCJcbiAgICAgICAgICAgICAgICBcIm5ldC9odHRwXCJcbiAgICAgICAgICAgIClcblxuICAgICAgICAgICAgdmFyIF8gPSByb3V0ZXMuUm91dGV7XG4gICAgICAgICAgICAgICAgUGF0dGVybjogXCJHRVQgL1wiLFxuICAgICAgICAgICAgICAgIEhhbmRsZXI6IGZ1bmMoXyBzY29wZXMuU2NvcGUsIHJlcXVlc3QgKmh0dHAuUmVxdWVzdCwgXyBodHRwLlJlc3BvbnNlV3JpdGVyKSB7XG4gICAgICAgICAgICAgICAgICAgIHZhciBmb3JtIHN0cnVjdCB7ICAgICAgICAgICAgICAgIC8vIENyZWF0ZXMgYSB6ZXJvIGluaXRpYWxpemVkIGZvcm0uXG4gICAgICAgICAgICAgICAgICAgICAgICBOYW1lIHN0cmluZyBcXGBmb3JtOlwibmFtZVwiXFxgXG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgXyA9IHJlY2VpdmUuRm9ybShyZXF1ZXN0LCAmZm9ybSkgLy8gUmVjZWl2ZXMgZGF0YSBpbnRvIGZvcm0uXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH1cbiAgICAgICAgYH1cbiAgICAvPlxuICAgIDxUaXA+XG4gICAgICAgIDxzcGFuPkZvcm0gc3RydWN0cyBjYW4gZGVmaW5lIHNsaWNlcyBhbmQgZmlsZXMuPC9zcGFuPlxuICAgICAgICA8Q29kZVxuICAgICAgICAgICAgbGFuZz1cImdvXCJcbiAgICAgICAgICAgIHNvdXJjZT17YFxuICAgICAgICAgICAgICAgIHBhY2thZ2UgbWFpblxuXG4gICAgICAgICAgICAgICAgaW1wb3J0IChcbiAgICAgICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvcmVjZWl2ZVwiXG4gICAgICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3JvdXRlc1wiXG4gICAgICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3Njb3Blc1wiXG4gICAgICAgICAgICAgICAgICAgIFwibWltZS9tdWx0aXBhcnRcIlxuICAgICAgICAgICAgICAgICAgICBcIm5ldC9odHRwXCJcbiAgICAgICAgICAgICAgICApXG5cbiAgICAgICAgICAgICAgICB2YXIgXyA9IHJvdXRlcy5Sb3V0ZXtcbiAgICAgICAgICAgICAgICAgICAgUGF0dGVybjogXCJHRVQgL1wiLFxuICAgICAgICAgICAgICAgICAgICBIYW5kbGVyOiBmdW5jKF8gc2NvcGVzLlNjb3BlLCByZXF1ZXN0ICpodHRwLlJlcXVlc3QsIF8gaHR0cC5SZXNwb25zZVdyaXRlcikge1xuICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGZvcm0gc3RydWN0IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBOYW1lICAgICBzdHJpbmcgICAgICAgICAgICAgICBcXGBmb3JtOlwibmFtZVwiXFxgXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgQ29tbWVudHMgW11zdHJpbmcgICAgICAgICAgICAgXFxgZm9ybTpcImNvbW1lbnRzXCJcXGAgLy8gU2xpY2Ugb2Ygc3RyaW5ncy5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBGaWxlICAgICBtdWx0aXBhcnQuRmlsZUhlYWRlciBcXGBmb3JtOlwiZmlsZVwiXFxgICAgICAvLyBGaWxlIGhhbmRsZXIuXG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICBfID0gcmVjZWl2ZS5Gb3JtKHJlcXVlc3QsICZmb3JtKSAvLyBSZWNlaXZlcyBkYXRhIGludG8gZm9ybS5cbiAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICBgfVxuICAgICAgICAvPlxuICAgICAgICA8c3Bhbj5Zb3UgY2FuIG9wZW4gYW5kIHJlYWQgdGhlIGZpbGUuPC9zcGFuPlxuICAgICAgICA8Q29kZVxuICAgICAgICAgICAgbGFuZz1cImdvXCJcbiAgICAgICAgICAgIHNvdXJjZT17YFxuICAgICAgICAgICAgICAgIHNyYywgXyA6PSBmb3JtLkZpbGUuT3BlbigpXG4gICAgICAgICAgICAgICAgZHN0LCBfIDo9IG9zLkNyZWF0ZShcIm15LWZpbGUudHh0XCIpXG4gICAgICAgICAgICAgICAgaW8uQ29weShzcmMsIGRzdClcbiAgICAgICAgICAgIGB9XG4gICAgICAgIC8+XG4gICAgICAgIDxzcGFuPlJlbWVtYmVyIHRvIGNsb3NlIHlvdXIgZmlsZXMuPC9zcGFuPlxuICAgICAgICA8Q29kZVxuICAgICAgICAgICAgbGFuZz1cImdvXCJcbiAgICAgICAgICAgIHNvdXJjZT17YFxuICAgICAgICAgICAgICAgIGRlZmVyIHNyYy5DbG9zZSgpXG4gICAgICAgICAgICAgICAgZGVmZXIgZHN0LkNsb3NlKClcbiAgICAgICAgICAgIGB9XG4gICAgICAgIC8+XG4gICAgPC9UaXA+XG4gICAgPGJyIC8+XG4gICAgPGJyIC8+XG4gICAgPFRpdGxlIHRleHQ9XCJKc29uXCIgLz5cbiAgICA8c3Bhbj5cbiAgICAgICAgVXNlIDxJbmxpbmVDb2RlIHNvdXJjZT1cInJlY2VpdmUuSnNvbigpXCIgLz5cbiAgICAgICAgdG8gcmVjZWl2ZSBjb250ZW50IGFzIGpzb24gd2hlbiB1c2luZyA8SW5saW5lQ29kZSBzb3VyY2U9XCJQT1NUXCIgLz5cbiAgICAgICAgYW5kIDxJbmxpbmVDb2RlIHNvdXJjZT1cIlBVVFwiIC8+IGh0dHAgdmVyYnMgYW5kXG4gICAgICAgIDxJbmxpbmVDb2RlIHNvdXJjZT1cInNlbmQuSnNvbigpXCIgLz4gdG8gc2VuZCBqc29uIGNvbnRlbnQuXG4gICAgPC9zcGFuPlxuICAgIDxDb2RlXG4gICAgICAgIGxhbmc9XCJnb1wiXG4gICAgICAgIHNvdXJjZT17YFxuICAgICAgICAgICAgcGFja2FnZSBtYWluXG5cbiAgICAgICAgICAgIGltcG9ydCAoXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvcmVjZWl2ZVwiXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvcm91dGVzXCJcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9zY29wZXNcIlxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3NlbmRcIlxuICAgICAgICAgICAgICAgIFwibmV0L2h0dHBcIlxuICAgICAgICAgICAgKVxuXG4gICAgICAgICAgICB0eXBlIEdyZWV0aW5nRGV0YWlscyBzdHJ1Y3QgeyAgIC8vIERlZmluZXMgYSBzdHJ1Y3QgaW4gd2hpY2ggdG9cbiAgICAgICAgICAgICAgICBOYW1lIHN0cmluZyBcXGBqc29uOlwibmFtZVwiXFxgIC8vIHN0b3JlIHRoZSBqc29uIGNvbnRlbnQuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIHZhciBfID0gcm91dGVzLlJvdXRle1xuICAgICAgICAgICAgICAgIFBhdHRlcm46IFwiR0VUIC9cIixcbiAgICAgICAgICAgICAgICBIYW5kbGVyOiBmdW5jKF8gc2NvcGVzLlNjb3BlLCByZXF1ZXN0ICpodHRwLlJlcXVlc3QsIHdyaXRlciBodHRwLlJlc3BvbnNlV3JpdGVyKSB7XG4gICAgICAgICAgICAgICAgICAgIHZhciBkZXRhaWxzIEdyZWV0aW5nRGV0YWlscyAgICAgICAgIC8vIENyZWF0ZXMgYSB6ZXJvIHZhbHVlLlxuICAgICAgICAgICAgICAgICAgICBfID0gcmVjZWl2ZS5Kc29uKHJlcXVlc3QsICZkZXRhaWxzKSAvLyBVbm1hcnNoYWxzIHRoZSBjb250ZW50IGludG8gZGV0YWlscy5cbiAgICAgICAgICAgICAgICAgICAgXyA9IHNlbmQuSnNvbih3cml0ZXIsIGRldGFpbHMpICAgICAgLy8gU2VuZHMgY29udGVudCBiYWNrIGFzIGpzb24uXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH1cbiAgICAgICAgYH1cbiAgICAvPlxuICAgIDxiciAvPlxuICAgIDxiciAvPlxuICAgIDxUaXRsZSB0ZXh0PVwiQ29va2llc1wiIC8+XG4gICAgPHNwYW4+XG4gICAgICAgIFVzZSA8SW5saW5lQ29kZSBzb3VyY2U9XCJyZWNlaXZlLkNvb2tpZSgpXCIgLz4gdG8gcmV0cmlldmUgY29va2llcyBhbmQgPElubGluZUNvZGUgc291cmNlPVwic2VuZC5Db29raWUoKVwiIC8+IHRvIHNlbmRcbiAgICAgICAgdGhlbS5cbiAgICA8L3NwYW4+XG4gICAgPENvZGVcbiAgICAgICAgbGFuZz1cImdvXCJcbiAgICAgICAgc291cmNlPXtgXG4gICAgICAgICAgICBwYWNrYWdlIG1haW5cblxuICAgICAgICAgICAgaW1wb3J0IChcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9yZWNlaXZlXCJcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9yb3V0ZXNcIlxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3Njb3Blc1wiXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvc2VuZFwiXG4gICAgICAgICAgICAgICAgXCJuZXQvaHR0cFwiXG4gICAgICAgICAgICApXG5cbiAgICAgICAgICAgIHZhciBfID0gcm91dGVzLlJvdXRle1xuICAgICAgICAgICAgICAgIFBhdHRlcm46IFwiR0VUIC9cIixcbiAgICAgICAgICAgICAgICBIYW5kbGVyOiBmdW5jKF8gc2NvcGVzLlNjb3BlLCByZXF1ZXN0ICpodHRwLlJlcXVlc3QsIHdyaXRlciBodHRwLlJlc3BvbnNlV3JpdGVyKSB7XG4gICAgICAgICAgICAgICAgICAgIG5pY2tuYW1lLCBfIDo9IHJlY2VpdmUuQ29va2llKHJlcXVlc3QsIFwibmlja25hbWVcIikgLy8gUmV0cmlldmVzIGNvb2tpZSBcIm5pY2tuYW1lXCIuXG4gICAgICAgICAgICAgICAgICAgIHNlbmQuQ29va2llKHdyaXRlciwgXCJuaWNrbmFtZVwiLCBuaWNrbmFtZSkgICAgICAgICAgLy8gU2VuZHMgaXQgYmFjay5cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfVxuICAgICAgICBgfVxuICAgIC8+XG4gICAgPGJyIC8+XG4gICAgPGJyIC8+XG4gICAgPFRpdGxlIHRleHQ9XCJTZXNzaW9uIElkXCIgLz5cbiAgICA8c3Bhbj5cbiAgICAgICAgVXNlIDxJbmxpbmVDb2RlIHNvdXJjZT1cIm5lZ290aWF0ZS5TZXNzaW9uSWQoKVwiIC8+IHRvIG5lZ290aWF0ZSBhIHNlc3Npb24gaWQgd2l0aCB0aGUgY2xpZW50LlxuICAgIDwvc3Bhbj5cbiAgICA8Q29kZVxuICAgICAgICBsYW5nPVwiZ29cIlxuICAgICAgICBzb3VyY2U9e2BcbiAgICAgICAgICAgIHBhY2thZ2UgbWFpblxuXG4gICAgICAgICAgICBpbXBvcnQgKFxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL25lZ290aWF0ZVwiXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvcm91dGVzXCJcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9zY29wZXNcIlxuICAgICAgICAgICAgICAgIFwibmV0L2h0dHBcIlxuICAgICAgICAgICAgKVxuXG4gICAgICAgICAgICB2YXIgXyA9IHJvdXRlcy5Sb3V0ZXtcbiAgICAgICAgICAgICAgICBQYXR0ZXJuOiBcIkdFVCAvXCIsXG4gICAgICAgICAgICAgICAgSGFuZGxlcjogZnVuYyhfIHNjb3Blcy5TY29wZSwgcmVxdWVzdCAqaHR0cC5SZXF1ZXN0LCB3cml0ZXIgaHR0cC5SZXNwb25zZVdyaXRlcikge1xuICAgICAgICAgICAgICAgICAgICBfLCBfID0gbmVnb3RpYXRlLlNlc3Npb25JZCh3cml0ZXIsIHJlcXVlc3QpIC8vIE5lZ290aWF0ZXMgc2Vzc2lvbiBpZCBhbmQgcmV0dXJucyBpdC5cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfVxuICAgICAgICBgfVxuICAgIC8+XG4gICAgPE5vdGU+XG4gICAgICAgIDxzcGFuPlRoZSBzZXNzaW9uIGlkIGlzIHJldHJpZXZlZCBmcm9tIHRoZSBjbGllbnTigJlzIDxJbmxpbmVDb2RlIHNvdXJjZT1cInNlc3Npb24taWRcIiAvPiBjb29raWUuPC9zcGFuPlxuICAgICAgICA8YnIgLz5cbiAgICAgICAgPHNwYW4+XG4gICAgICAgICAgICBJZiB0aGUgY2xpZW50IGRvZXNu4oCZdCBwcm92aWRlIHN1Y2ggY29va2llLCA8SW5saW5lQ29kZSBzb3VyY2U9XCJuZWdvdGlhdGUuU2Vzc2lvbklkKClcIiAvPlxuICAgICAgICAgICAgY3JlYXRlcyBhIG5ldyBzZXNzaW9uIGlkIGFuZCBzZW5kcyB0aGUgY29va2llIHRvIHRoZSBjbGllbnQuXG4gICAgICAgIDwvc3Bhbj5cbiAgICAgICAgPENhdXRpb24+XG4gICAgICAgICAgICA8c3Bhbj5cbiAgICAgICAgICAgICAgICBTZXNzaW9uIGlkIG11c3QgYWx3YXlzIGJlIG5lZ290aWF0ZWQgYmVmb3JlIGludm9raW5nXG4gICAgICAgICAgICAgICAgPElubGluZUNvZGUgc291cmNlPVwid3JpdGVyLldyaXRlSGVhZGVyKClcIiAvPi5cbiAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgPC9DYXV0aW9uPlxuICAgIDwvTm90ZT5cbiAgICA8YnIgLz5cbiAgICA8YnIgLz5cbiAgICA8VGl0bGUgdGV4dD1cIlJlZGlyZWN0XCIgLz5cbiAgICA8c3Bhbj5Vc2UgPElubGluZUNvZGUgc291cmNlPVwic2VuZC5Ub0xvY2F0aW9uKClcIiAvPiB0byByZWRpcmVjdCB0byBhbm90aGVyIHBhZ2UuPC9zcGFuPlxuXG4gICAgPENvZGVcbiAgICAgICAgbGFuZz1cImdvXCJcbiAgICAgICAgc291cmNlPXtgXG4gICAgICAgICAgICBwYWNrYWdlIG1haW5cblxuICAgICAgICAgICAgaW1wb3J0IChcbiAgICAgICAgICAgICAgICBcIm1haW4vbGliL3dlYi9yb3V0ZXNcIlxuICAgICAgICAgICAgICAgIFwibWFpbi9saWIvd2ViL3Njb3Blc1wiXG4gICAgICAgICAgICAgICAgXCJtYWluL2xpYi93ZWIvc2VuZFwiXG4gICAgICAgICAgICAgICAgXCJuZXQvaHR0cFwiXG4gICAgICAgICAgICApXG5cbiAgICAgICAgICAgIHZhciBfID0gcm91dGVzLlJvdXRle1xuICAgICAgICAgICAgICAgIFBhdHRlcm46IFwiR0VUIC9cIixcbiAgICAgICAgICAgICAgICBIYW5kbGVyOiBmdW5jKF8gc2NvcGVzLlNjb3BlLCBfICpodHRwLlJlcXVlc3QsIHdyaXRlciBodHRwLlJlc3BvbnNlV3JpdGVyKSB7XG4gICAgICAgICAgICAgICAgICAgIHNlbmQuVG9Mb2NhdGlvbih3cml0ZXIsIFwiL3NvbWUtb3RoZXItcGFnZVwiKSAvLyBTZW5kcyBjbGllbnQgdG8gc29tZS1vdGhlci1wYWdlLlxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB9XG4gICAgICAgIGB9XG4gICAgLz5cbiAgICB7I3NuaXBwZXQgcmlnaHRTaWRlYmFyKHsgYm9keSB9KX1cbiAgICAgICAgPFJpZ2h0U2lkZWJhclxuICAgICAgICAgICAge2JvZHl9XG4gICAgICAgICAgICBpdGVtcz17W1xuICAgICAgICAgICAgICAgIHsgc2hpZnQ6IDAsIHRleHQ6IFwiQmFzaWNzXCIgfSxcbiAgICAgICAgICAgICAgICB7IHNoaWZ0OiAwLCB0ZXh0OiBcIlNlcnZlXCIgfSxcbiAgICAgICAgICAgICAgICB7IHNoaWZ0OiAwLCB0ZXh0OiBcIlBhdGggRmllbGRzXCIgfSxcbiAgICAgICAgICAgICAgICB7IHNoaWZ0OiAwLCB0ZXh0OiBcIk1lc3NhZ2VzXCIgfSxcbiAgICAgICAgICAgICAgICB7IHNoaWZ0OiAwLCB0ZXh0OiBcIkhlYWRlcnMgRmllbGRzICYgU3RhdHVzXCIgfSxcbiAgICAgICAgICAgICAgICB7IHNoaWZ0OiAwLCB0ZXh0OiBcIlF1ZXJpZXNcIiB9LFxuICAgICAgICAgICAgICAgIHsgc2hpZnQ6IDAsIHRleHQ6IFwiRm9ybXNcIiB9LFxuICAgICAgICAgICAgICAgIHsgc2hpZnQ6IDAsIHRleHQ6IFwiSnNvblwiIH0sXG4gICAgICAgICAgICAgICAgeyBzaGlmdDogMCwgdGV4dDogXCJDb29raWVzXCIgfSxcbiAgICAgICAgICAgICAgICB7IHNoaWZ0OiAwLCB0ZXh0OiBcIlNlc3Npb24gSWRcIiB9LFxuICAgICAgICAgICAgICAgIHsgc2hpZnQ6IDAsIHRleHQ6IFwiUmVkaXJlY3RcIiB9LFxuICAgICAgICAgICAgXX1cbiAgICAgICAgLz5cbiAgICB7L3NuaXBwZXR9XG4gICAgeyNzbmlwcGV0IGZvb3RlcigpfVxuICAgICAgICA8Rm9vdGVyXG4gICAgICAgICAgICBwcmV2aW91cz17eyBsYWJlbDogXCJHZXQgU3RhcnRlZFwiLCBocmVmOiBiYXNlKFwiL2dldF9zdGFydGVkXCIsIHsgcHJlZml4IH0pIH19XG4gICAgICAgICAgICBuZXh0PXt7IGxhYmVsOiBcIldlYiBTb2NrZXRzXCIsIGhyZWY6IGJhc2UoXCIvd2ViX3NvY2tldHNcIiwgeyBwcmVmaXggfSkgfX1cbiAgICAgICAgLz5cbiAgICB7L3NuaXBwZXR9XG48L1BhZ2U+XG4iXSwibWFwcGluZ3MiOiI7ME1BQUEsU0FlQyxFQUFJLEVBQUEsOENBbVlTLGNBQVksRUFBQSxJQUFBLEtBQUcsT0FBSSxJQUFBLEVBQUEsQ0FBSixLQUNwQixFQUFBLEVBQUEsbUJBQ0ksRUFBSSxXQUVDLE1BQU8sRUFBRyxLQUFNLFFBQVEsR0FDeEIsTUFBTyxFQUFHLEtBQU0sT0FBTyxHQUN2QixNQUFPLEVBQUcsS0FBTSxhQUFhLEdBQzdCLE1BQU8sRUFBRyxLQUFNLFVBQVUsR0FDMUIsTUFBTyxFQUFHLEtBQU0seUJBQXlCLEdBQ3pDLE1BQU8sRUFBRyxLQUFNLFNBQVMsR0FDekIsTUFBTyxFQUFHLEtBQU0sT0FBTyxHQUN2QixNQUFPLEVBQUcsS0FBTSxNQUFNLEdBQ3RCLE1BQU8sRUFBRyxLQUFNLFNBQVMsR0FDekIsTUFBTyxFQUFHLEtBQU0sWUFBWSxHQUM1QixNQUFPLEVBQUcsS0FBTSxVQUFVLE1BSTlCLE9BQU0sR0FBQSxnQkFFSSxNQUFPLGNBQWUsS0FBTSxFQUFLLGVBQWMsQ0FBSSxPQUFNLEVBQUEsTUFBQSxDQUFBLGVBQzdELE1BQU8sY0FBZSxLQUFNLEVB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
# Page snapshot

```yaml
- generic [ref=e1]:
  - text: User is not Logged in
  - generic [ref=e4]:
    - list [ref=e7]:
      - listitem [ref=e8]:
        - link "Login" [ref=e9] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e10]:
        - link "Register" [ref=e11] [cursor=pointer]:
          - /url: "#"
    - generic [ref=e12]:
      - heading "Access and Authentication" [level=1] [ref=e13]
      - generic [ref=e14]:
        - heading "Login" [level=2] [ref=e15]
        - table [ref=e16]:
          - rowgroup [ref=e17]:
            - row "User Name? John" [ref=e18]:
              - cell "User Name?" [ref=e19]: User Name?
              - cell "John" [ref=e20]:
                - textbox [active] [ref=e21]: John
            - row "Password? edgewords123" [ref=e22]:
              - cell "Password?" [ref=e23]: Password?
              - cell "edgewords123" [ref=e24]:
                - textbox [ref=e25]: edgewords123
            - row "Submit Clear" [ref=e26]:
              - cell [ref=e27]
              - cell "Submit Clear" [ref=e28]:
                - link "Submit" [ref=e29] [cursor=pointer]:
                  - /url: "#"
                - link "Clear" [ref=e30] [cursor=pointer]:
                  - /url: "#"
  - generic [ref=e31]: ©2014 Edgewords Limited
```
; x86-64 Linux, no libc, hand-written ELF header. nasm -f bin
BITS 64
org 0x400000

ehdr:   db 0x7f,"ELF",2,1,1,0
        times 8 db 0
        dw 2, 62                ; ET_EXEC, x86-64
        dd 1
        dq _start, phdr - $$, 0
        dd 0
        dw 64, 56, 1, 0, 0, 0
phdr:   dd 1, 5                 ; PT_LOAD, read+execute
        dq 0, $$, $$, filesize, filesize, 0x1000

_start:
        ; PID 1 ignores unhandled signals: handle SIGTERM and SIGINT
        mov edi, 15
        call trap
        mov edi, 2
        call trap

        push 41                 ; socket(AF_INET, SOCK_STREAM, 0)
        pop rax
        push 2
        pop rdi
        push 1
        pop rsi
        cdq
        syscall
        mov ebx, eax

        mov esi, 1              ; SOL_SOCKET
        push 2                  ; SO_REUSEADDR
        pop rdx
        mov r10d, one
        call setopt
        mov r10d, timeout       ; inherited by accepted sockets
        push 20                 ; SO_RCVTIMEO
        pop rdx
        call setopt
        push 21                 ; SO_SNDTIMEO
        pop rdx
        call setopt

        mov edi, ebx
        push 49                 ; bind
        pop rax
        mov esi, addr
        push 16
        pop rdx
        syscall
        test eax, eax
        js die
        push 50                 ; listen
        pop rax
        push 127
        pop rsi
        syscall

        sub rsp, 1024
accept: mov edi, ebx
        push 43
        pop rax
        xor esi, esi
        xor edx, edx
        syscall
        test eax, eax
        js accept
        mov ebp, eax

        mov edi, ebp            ; recvfrom(c, rsp, 6, MSG_WAITALL)
        mov rsi, rsp
        push 6
        pop rdx
        mov r10d, 0x100
        xor r8d, r8d
        xor r9d, r9d
        push 45
        pop rax
        syscall
        cmp eax, 6
        jne close
        mov esi, notfound
        mov edx, notfound_len
        cmp dword [rsp], "GET "
        jne reply
        cmp word [rsp+4], "/ "
        jne reply
        mov esi, response
        mov edx, response_len

reply:  mov edi, ebp            ; sendto(c, buf, len, MSG_NOSIGNAL)
        mov r10d, 0x4000
        xor r8d, r8d
        push 44
        pop rax
        syscall
        mov edi, ebp            ; shutdown(c, SHUT_WR)
        push 1
        pop rsi
        push 48
        pop rax
        syscall
drain:  xor eax, eax            ; read the rest, so close() sends no RST
        mov edi, ebp
        mov rsi, rsp
        mov edx, 1024
        syscall
        test eax, eax
        jg drain
close:  mov edi, ebp
        push 3
        pop rax
        syscall
        jmp accept

setopt: mov edi, ebx
        push 54
        pop rax
        push 16
        pop r8
        cmp edx, 2
        jne .go
        push 4
        pop r8
.go:    syscall
        ret

trap:   mov esi, sigact         ; rt_sigaction(sig, act, 0, 8)
        xor edx, edx
        push 8
        pop r10
        push 13
        pop rax
        syscall
        ret

die:    push 60
        pop rax
        xor edi, edi
        syscall

sigact:  dq die, 0x04000000, die, 0
addr:    dw 2
         db 0x1f, 0x90          ; port 8080
         dd 0, 0, 0
one:     dd 1
timeout: dq 2, 0
notfound: db "HTTP/1.1 404 Not Found",13,10,"Content-Length:0",13,10,"Connection:close",13,10,13,10
notfound_len equ $ - notfound
response: incbin "response.bin"
response_len equ $ - response
filesize equ $ - $$

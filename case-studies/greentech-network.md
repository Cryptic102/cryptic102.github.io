## Problem

A company has two buildings, four departments and a server room. Everyone needs an address, names that work, email and the internet, through one public address. This was my project for CSE405 Computer Networks.

## Approach

1. Cut one block of addresses into five parts, largest first, so each department fits and 432 addresses stay free.
2. Connect two Cisco routers, and let them share routes with RIPv2.
3. Run one DHCP server for both buildings, plus DNS and email.
4. Give the whole company one public address with PAT.
5. Test it all in Packet Tracer.

![The network in Cisco Packet Tracer, with two buildings, their switches and the link to the internet](/assets/images/network-topology.webp)

## Result

All 12 tests passed: addresses in every department, pings inside and between buildings, the internet, names and email. The web page rebuilds the routing from the exported settings, so you can follow a packet step by step.

## What I learned

**A broadcast stops at the router.** Computers in the second building couldn’t ask the DHCP server for an address until each router passed the request on. One line, `ip helper-address`, does it.

**Plan addresses before cables.** Starting with the largest department keeps the free space in one piece.

**What I’d do next.** Replace RIP with OSPF, lock down the switches, and add a second link between the buildings.

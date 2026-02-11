"use client";
import React, { useContext } from "react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import Link from "next/link";
import { Heart, Loader, ShoppingCart, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Cartcontext } from "@/Context/Cartcontext";
import { signOut, useSession } from "next-auth/react";
export default function Navbar() {
  let { cartdata, isloading } = useContext(Cartcontext);
  let session = useSession();
  return (
    <>
      <nav className="sticky top-0 w-full md:flex justify-between items-center p-5 bg-black/5 z-50 backdrop-blur-sm">
        <div>
          <Link href={"/"}>
            <p className="text-2xl font-bold">
              <span className="text-white bg-black px-3 py-1 rounded-xl me-1">
                S
              </span>
              ShopMart
            </p>
          </Link>
        </div>

        <NavigationMenu className="justify-between w-full ">
          <NavigationMenuList className="flex flex-col lg:flex-row">
            <NavigationMenuItem>
              <NavigationMenuLink
                asChild
                className={navigationMenuTriggerStyle()}
              >
                <Link className="w-full" href="/products">
                  Products
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink
                asChild
                className={navigationMenuTriggerStyle()}
              >
                <Link className="w-full" href="/brands">
                  Brands
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink
                asChild
                className={navigationMenuTriggerStyle()}
              >
                <Link className="w-full" href="/categories">
                  Categories
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        <div className="flex items-center">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="cursor-pointer bg-transparent shadow-0 border-0"
              >
                <User className="size-7" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="z-50 bg-white">
              <DropdownMenuGroup>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {session.status == "authenticated" ? (
                  <>
                    {" "}
                    <Link className="w-full" href={"/allorders"}>
                      <DropdownMenuItem className="cursor-pointer">
                        Your orders
                      </DropdownMenuItem>
                    </Link>
                    <Link className="w-full" href={"/changepassword"}>
                      <DropdownMenuItem className="cursor-pointer">
                        Change Password
                      </DropdownMenuItem>
                    </Link>
                      <DropdownMenuItem className="cursor-pointer" onClick={()=>signOut({
                        callbackUrl:"/"
                      })}>
                        Logout
                      </DropdownMenuItem>
                  </>
                ) : (
                  <>
                    {" "}
                    <Link className="w-full" href={"/login"}>
                      <DropdownMenuItem className="cursor-pointer">
                        Login
                      </DropdownMenuItem>
                    </Link>
                    <Link className="w-full" href={"/register"}>
                      <DropdownMenuItem className="cursor-pointer">
                        Register
                      </DropdownMenuItem>
                    </Link>
                  </>
                )}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          {session.status == "authenticated" && <>
            <div className="relative">
              <Link href={"/cart"}>
                <ShoppingCart className="size-7" />
                <Badge className="absolute -top-3 -right-3">
                  {isloading ? (
                    <Loader className="animate-spin" />
                  ) : (
                    cartdata?.numOfCartItems
                  )}
                </Badge>
              </Link>
            </div>
            <Link href={`/wishlist`} className="ms-4">
                  <Heart className="size-7"/>
            </Link>
            </>
          }
        </div>
      </nav>
    </>
  );
}

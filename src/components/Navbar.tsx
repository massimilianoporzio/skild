/*
 *   Copyright (c) 2026 Massimiliano Porzio
 *   All rights reserved.
 */
import { Link } from "@tanstack/react-router";
import { LogIn } from "lucide-react";

/*
 *   Copyright (c) 2026 Massimiliano Porzio
 *   All rights reserved.
 */
const Navbar = () => (
	<nav className="navbar">
		<div className="brand">
			<div className="mark">
				<div className="glyph" />
			</div>
			<Link to="/">
				<span>Skild</span>
			</Link>
		</div>
		<div className="actions">
			<Link className="btn-primary" to="/sign-in/$">
				<LogIn size={16} />
				Sign in
			</Link>
		</div>
	</nav>
);

export default Navbar;

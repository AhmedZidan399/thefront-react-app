import React from "react";
import {
	Box,
	Container,
	Grid,
	Typography,
	Link,
	IconButton,
} from "@mui/material";
import TwitterIcon from "@mui/icons-material/Twitter";
import GitHubIcon from "@mui/icons-material/GitHub";
import FacebookIcon from "@mui/icons-material/Facebook";

export default function Footer() {
	return (
		<Box component="footer" sx={{ py: 8 }}>
			<Container maxWidth="lg">
				<Grid
					container
					style={{
						flexDirection: "column",
						justifyContent: "center",
						alignItems: "center",
					}}
					spacing={1}
					alignItems="flex-start"
				>
					<img
						src="/assets/imgi_1_logo.svg"
						alt="logo"
						style={{ maxWidth: "120px", height: "auto" }}
					/>
					<Typography
						variant="body2"
						color="text.secondary"
						sx={{ my: 2 }}
					>
						© theFront. 2021, Maccarian. All rights reserved
					</Typography>

					<Box sx={{ display: "flex", gap: 1 }}>
						<IconButton
							aria-label="twitter"
							href="#"
							size="small"
							sx={{ color: "text.secondary" }}
						>
							<TwitterIcon />
						</IconButton>
						<IconButton
							aria-label="github"
							href="#"
							size="small"
							sx={{ color: "text.secondary" }}
						>
							<GitHubIcon />
						</IconButton>
						<IconButton
							aria-label="facebook"
							href="#"
							size="small"
							sx={{ color: "text.secondary" }}
						>
							<FacebookIcon />
						</IconButton>
					</Box>
				</Grid>
			</Container>
		</Box>
	);
}
